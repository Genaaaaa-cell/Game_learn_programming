import { CircleAlert, ChevronRight } from "lucide-react";
import { commandLabel, poseLabel } from "./labels";
import type { RunLog } from "./player";

const status = {
  running: "Đang chạy",
  completed: "Đã chạy xong",
  cancelled: "Đã hủy",
};
export function SampleHistory({ run }: { run: RunLog }) {
  return (
    <article className="history-run">
      <h3>
        Lượt #{run.id} · {run.room} · {status[run.status]}
      </h3>
      {run.events.map((e) => (
        <div key={e.line}>
          <code>
            {e.line}. {commandLabel(e.command)}
          </code>{" "}
          ·{" "}
          {e.status === "blocked"
            ? e.reason === "wall"
              ? "Gặp tường"
              : "Chạm biên"
            : "Đã chạy"}{" "}
          · {e.actual}/{e.requested} ô
          <small>
            {poseLabel(e.before)} → {poseLabel(e.after)}
          </small>
        </div>
      ))}
      {run.interrupted && (
        <div>
          {run.interrupted.input.line}.{" "}
          {commandLabel(run.interrupted.input.command)} · Đã hủy
          <small>
            {poseLabel(run.interrupted.before)} →{" "}
            {poseLabel(run.interrupted.at)}
          </small>
        </div>
      )}
    </article>
  );
}
export function SampleTerminal({ run }: { run: RunLog }) {
  return (
    <div role="log" aria-label="Nhật ký lệnh mẫu" className="output sample-log">
      {run.events.map((e) => (
        <div key={e.line} className={e.status === "blocked" ? "contact" : ""}>
          {e.status === "blocked" ? <CircleAlert /> : <ChevronRight />}Dòng{" "}
          {e.line} · {e.message}
        </div>
      ))}
      {run.status === "running" && !run.events.length && (
        <div>Đang thực hiện lệnh mẫu…</div>
      )}
    </div>
  );
}
