import { useState, useLayoutEffect, useSyncExternalStore } from "react";
import { corner } from "../levels/corner";
import { RobotPlayer } from "../features/game/player";
import { poseLabel } from "../features/game/labels";
import { SampleControls } from "../features/game/SampleControls";
import { SampleHistory, SampleTerminal } from "../features/game/RunLog";
import type { Command, Level } from "../types/game";
import "../styles/lab.css";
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
  const [player] = useState(() => new RobotPlayer(crystal));
  useLayoutEffect(() => player.dispose, [player]);
  const motion = useSyncExternalStore(player.subscribe, player.getSnapshot);
  const { level, robot, frame } = motion;
  const [output, setOutput] = useState<"scene" | "log" | "preview">("scene");
  const [hasMotion, setHasMotion] = useState(false);
  const latest = motion.history[0];
  const logVisible = output === "log" && !!latest;
  const previewVisible = output === "preview";
  const run = (commands: Command[]) => {
    if (player.play(commands, options.reduced)) {
      setScene("idle");
      setHasMotion(true);
      setOutput("log");
    }
  };
  const reset = (nextLevel: Level = level) => {
    player.reset(nextLevel);
    setScene("reset");
    setHasMotion(false);
    setOutput("scene");
  };
  const close = () => setOverlay(null);
  const preview = (source: string) => {
    setHistory((h) => [source, ...h]);
    setOutput("preview");
  };
  const highlight =
    frame || logVisible || previewVisible
      ? undefined
      : scene === "error"
        ? { kind: "error" as const, line: samples.error.line }
        : scene === "running" || scene === "paused"
          ? { kind: "running" as const, line: samples.success.line }
          : undefined;
  const waiting = scene === "idle" || scene === "reset";
  return (
    <main className={import.meta.env.DEV ? "play lab" : "play"}>
      <header>
        <Link className="brand" to="/" aria-label="LOST SIGNAL — Trang đầu">
          <img src="/signal.svg" alt="" />
          LOST SIGNAL
        </Link>
        <h1>
          {import.meta.env.DEV ? (
            <select
              aria-label="Bản đồ"
              value={level === corner ? "corner" : "crystal"}
              onChange={(e) =>
                reset(e.target.value === "corner" ? corner : crystal)
              }
            >
              <option value="crystal">01 / {crystal.title}</option>
              <option value="corner">{corner.title} · Bản thử kỹ thuật</option>
            </select>
          ) : (
            <>
              01 <span>/</span> {crystal.title}
            </>
          )}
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
            <h2>{level.mission}</h2>
          </div>
          <Board
            level={level}
            robot={robot}
            frame={frame}
            lit={!hasMotion && !previewVisible && scene === "done"}
          />
          <div className="robotStatus">
            <span className={motion.hasCollision ? "contact" : ""}>
              <Bot />
              {frame
                ? `Đang chạy · Dòng ${frame.input.line}`
                : motion.hasCollision
                  ? "Có va chạm"
                  : hasMotion
                    ? "Đã chạy xong"
                    : waiting || previewVisible
                      ? "Robot đang chờ lệnh"
                      : states[scene]}
              {import.meta.env.DEV && <small>{poseLabel(robot)}</small>}
            </span>
            <Button className="quiet" onClick={() => setOverlay("history")}>
              <History />
              Xem lại hành trình
            </Button>
          </div>
          {import.meta.env.DEV && <SampleControls frame={frame} run={run} />}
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
            <Button
              className={import.meta.env.DEV ? "" : "primary"}
              onClick={() => preview(code)}
            >
              <Triangle fill="currentColor" />
              Xem trước code <kbd>Ctrl + Enter</kbd>
            </Button>
            <Button onClick={() => reset()}>
              <RotateCcw />
              Đặt lại
            </Button>
          </div>
          <div className="bar">
            <Terminal />
            TERMINAL
            {logVisible ? (
              <span className="preview">Lệnh mẫu · Lượt #{latest.id}</span>
            ) : (
              <div className="preview">
                {hasMotion && (
                  <button
                    type="button"
                    className="log-switch"
                    onClick={() => setOutput("log")}
                  >
                    Nhật ký mẫu
                  </button>
                )}
                {!hasMotion && (
                  <>
                    Mẫu
                    <select
                      aria-label="Trạng thái mô phỏng"
                      disabled={!!frame}
                      value={previewVisible ? "preview" : scene}
                      onChange={(e) => {
                        setOutput("scene");
                        setScene(e.target.value as Scene);
                      }}
                    >
                      {previewVisible && (
                        <option value="preview" disabled>
                          Code vừa gửi
                        </option>
                      )}
                      {Object.entries(states).map(([key, name]) => (
                        <option value={key} key={key}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </>
                )}
              </div>
            )}
          </div>
          {logVisible ? (
            <SampleTerminal key={latest.id} run={latest} />
          ) : (
            <div
              className={"output " + (previewVisible ? "idle" : scene)}
              role="status"
              key={scene + history.length}
            >
              <div>
                {previewVisible ? (
                  <ChevronRight />
                ) : scene === "error" ? (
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
                {previewVisible
                  ? "Chỉ xem trước · Robot không nhận code này."
                  : messages[scene]}
              </div>
              {previewVisible && (
                <pre>
                  Lượt xem trước #{history.length} · Chưa thực thi{"\n"}
                  {history[0]}
                </pre>
              )}
              {!previewVisible && scene === "running" && (
                <progress aria-label="Đang xử lý bản mẫu" />
              )}
            </div>
          )}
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
                if (!hasMotion) {
                  setOutput("scene");
                  setScene("idle");
                }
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
          {motion.history.length > 0 && (
            <>
              <p>Lệnh mẫu · Mới nhất trước</p>
              {motion.history.map((run) => (
                <SampleHistory key={run.id} run={run} />
              ))}
            </>
          )}
          <p>
            {history.length
              ? "Code xem trước · Chưa thực thi"
              : !motion.history.length
                ? "Chưa có lượt nào. Hãy thử Xem trước code."
                : null}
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
