import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Settings,
  Lightbulb,
  Play as Triangle,
  RotateCcw,
  History,
  CodeXml,
  Terminal,
  CircleAlert,
  CheckCircle2,
  Pause,
  Target,
  ChevronRight,
  LoaderCircle,
  Bot,
  FileCode2,
} from "lucide-react";
import {
  Button,
  IconButton,
  Modal,
  Preferences,
  Support,
  Footer,
} from "../components/ui/Controls";
import { Board } from "../components/game/Board";
import { PythonEditor } from "../features/editor/PythonEditor";
import { crystal, samples } from "../levels/crystal";
import type { Options } from "../routes/AppRoutes";
const states = {
  idle: "Chờ lệnh",
  running: "Đang chạy",
  paused: "Tạm dừng",
  error: "Lỗi cú pháp",
  done: "Hoàn thành",
  reset: "Đặt lại",
};
type Scene = keyof typeof states;
type Overlay = "settings" | "hint" | "history" | "restore" | null;
const messages = {
  idle: "Đang chờ lệnh...",
  running: "Đang xem trước dòng 1.",
  paused: "Đã tạm dừng bản xem trước.",
  error: `Ví dụ lỗi · ${samples.error.message} Dấu ( đã có bạn đóng cặp chưa?`,
  done: "Ví dụ hoàn thành · Căn phòng được cấp điện. Đây không phải kết quả chấm bài.",
  reset: "Đã đặt lại. Robot đang chờ lệnh.",
};
export function Play(options: Options) {
  const [scene, setScene] = useState<Scene>("idle");
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [code, setCode] = useState(crystal.code);
  const [history, setHistory] = useState<string[]>([]);
  const close = () => setOverlay(null);
  const preview = (source: string) => {
    setHistory((h) => [source, ...h]);
    setScene("running");
  };
  const highlight =
    scene === "error"
      ? { kind: "error" as const, line: samples.error.line }
      : scene === "running" || scene === "paused"
        ? { kind: "running" as const, line: samples.success.line }
        : undefined;
  const waiting = scene === "idle" || scene === "reset";
  return (
    <main className="play">
      <header>
        <Link className="brand" to="/" aria-label="LOST SIGNAL — Trang đầu">
          <img src="/signal.svg" alt="" />
          LOST SIGNAL
        </Link>
        <h1>
          01 <span>/</span> {crystal.title}
        </h1>
        <Button className="hint" onClick={() => setOverlay("hint")}>
          <Lightbulb /> Gợi ý
        </Button>
        <IconButton tip="Cài đặt" onClick={() => setOverlay("settings")}>
          <Settings />
        </IconButton>
      </header>
      <div className="workspace">
        <section className="room panel">
          <div className="mission">
            <div className="eyebrow">
              <Target /> NHIỆM VỤ
            </div>
            <h2>{crystal.mission}</h2>
          </div>
          <Board lit={scene === "done"} />
          <div className="robotStatus">
            <span className={scene}>
              <Bot />
              {waiting ? "Robot đang chờ lệnh" : states[scene]}
            </span>
            <Button className="quiet" onClick={() => setOverlay("history")}>
              <History />
              Xem lại hành trình
            </Button>
          </div>
        </section>
        <section className="coding panel">
          <div className="bar">
            <CodeXml /> PYTHON{" "}
            <span className="simulation">Mô phỏng — chưa chạy Python</span>
          </div>
          <div className="min-h-0 min-w-0 overflow-hidden">
            <PythonEditor
              code={code}
              onChange={setCode}
              onRun={preview}
              highlight={highlight}
            />
          </div>
          <div className="actions">
            <Button className="primary" onClick={() => preview(code)}>
              <Triangle fill="currentColor" />
              Chạy <kbd>Ctrl + Enter</kbd>
            </Button>
            <Button onClick={() => setScene("reset")}>
              <RotateCcw />
              Đặt lại
            </Button>
          </div>
          <div className="bar">
            <Terminal />
            TERMINAL
            <label className="preview">
              Mẫu
              <select
                aria-label="Trạng thái mô phỏng"
                value={scene}
                onChange={(e) => setScene(e.target.value as Scene)}
              >
                {Object.entries(states).map(([key, name]) => (
                  <option value={key} key={key}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div
            className={"output " + scene}
            role="status"
            key={scene + history.length}
          >
            <div>
              {scene === "error" ? (
                <CircleAlert />
              ) : scene === "done" ? (
                <CheckCircle2 />
              ) : scene === "paused" ? (
                <Pause />
              ) : scene === "running" ? (
                <LoaderCircle className="animate-spin" />
              ) : (
                <ChevronRight />
              )}
              {messages[scene]}
            </div>
            {scene === "running" && history.length > 0 && (
              <pre>
                Lượt xem trước #{history.length} · Chưa thực thi{"\n"}
                {history[0]}
              </pre>
            )}
            {scene === "running" && (
              <progress aria-label="Đang xử lý bản mẫu" />
            )}
          </div>
        </section>
      </div>
      <Footer />
      {overlay === "hint" && (
        <Modal title="Gợi ý" close={close}>
          <p>
            Số 1 trong <code>move(1)</code> có ý nghĩa gì nhỉ?
          </p>
          <Button className="primary w-full" onClick={close}>
            Thử tiếp
          </Button>
        </Modal>
      )}
      {overlay === "settings" && (
        <Preferences options={options} close={close}>
          <h3>Mức hỗ trợ</h3>
          <Support {...options} />
          <Button className="w-full mb-4" onClick={() => setOverlay("restore")}>
            <FileCode2 />
            Khôi phục code mẫu
          </Button>
        </Preferences>
      )}
      {overlay === "restore" && (
        <Modal title="Khôi phục code mẫu?" close={close}>
          <p>
            Thay nội dung hiện tại bằng <code>{crystal.code}</code>. Lịch sử xem
            trước vẫn được giữ.
          </p>
          <div className="flex gap-3">
            <Button onClick={close}>Hủy</Button>
            <Button
              className="primary"
              onClick={() => {
                setCode(crystal.code);
                setScene("reset");
                close();
              }}
            >
              Khôi phục
            </Button>
          </div>
        </Modal>
      )}
      {overlay === "history" && (
        <Modal title="Xem lại hành trình" close={close}>
          <p>
            {history.length
              ? "Các lượt xem trước trong phòng này, mới nhất trước. Chưa có chuyển động thật."
              : "Chưa có lượt xem trước. Hãy bấm Chạy để lưu bản code hiện tại."}
          </p>
          {history.map((source, i) => (
            <pre key={history.length - i}>
              #{history.length - i}
              {"\n"}
              {source}
            </pre>
          ))}
        </Modal>
      )}
    </main>
  );
}
