import { useState } from "react";
import {
  CornerDownRight,
  Footprints,
  Play,
  SquareTerminal,
} from "lucide-react";
import { Button } from "../../components/ui/Controls";
import type { Command } from "../../types/game";
import type { Frame } from "./player";
import { commandLabel } from "./labels";
import { move, presets, signedSteps, turn } from "./samples";

interface SampleProps {
  frame?: Frame;
  run: (commands: Command[]) => void;
}
export function SampleControls({ frame, run }: SampleProps) {
  const [raw, setRaw] = useState("1");
  const [selected, setSelected] = useState(0);
  const steps = signedSteps(raw);
  const busy = !!frame;
  const sequence = presets[selected].commands;
  // Highlight the actual typed source, not a possibly unrelated editor line.
  const listed = frame?.program ?? sequence;
  return (
    <section className="sample-controls" aria-label="Chạy lệnh mẫu">
      <div className="program">
        <strong>
          <SquareTerminal size={16} /> Lệnh mẫu
        </strong>
        <ol aria-label="Dòng lệnh mẫu">
          {listed.map((cmd, i) => (
            <li
              key={i}
              aria-current={frame?.input.line === i + 1 ? "step" : undefined}
            >
              <span>{i + 1}</span> {commandLabel(cmd)}
            </li>
          ))}
        </ol>
      </div>
      <div className="sample-inputs">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (steps !== null && !busy) run([move(steps)]);
          }}
        >
          <label className="step-field">
            <span>Số ô (+/−)</span>
            <input
              aria-label="Số bước"
              value={raw}
              onChange={(e) => setRaw(e.target.value)}
              aria-invalid={steps === null}
              disabled={busy}
            />
          </label>
          <Button
            type="submit"
            disabled={busy || steps === null}
            title={steps === null ? "Cần số nguyên" : commandLabel(move(steps))}
          >
            <Footprints />
            Đi
          </Button>
          <Button
            onClick={() => run([turn])}
            disabled={busy}
            title={commandLabel(turn)}
          >
            <CornerDownRight />
            Rẽ phải
          </Button>
        </form>
        <div className="sample-sequence">
          <select
            aria-label="Chuỗi mẫu"
            disabled={busy}
            value={selected}
            onChange={(e) => setSelected(Number(e.target.value))}
          >
            {presets.map(({ title }, i) => (
              <option value={i} key={title}>
                {title}
              </option>
            ))}
          </select>
          <Button
            className="primary"
            disabled={busy}
            onClick={() => run(sequence)}
          >
            <Play fill="currentColor" />
            Chạy chuỗi mẫu
          </Button>
        </div>
      </div>
      {steps === null && (
        <p role="alert" className="error step-error">
          Nhập số nguyên an toàn, ví dụ 3 hoặc -1.
        </p>
      )}
    </section>
  );
}
