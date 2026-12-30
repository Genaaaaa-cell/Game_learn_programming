import { simulateSequence } from "../../engine/simulation/sequence";
import {
  acceptsResult,
  type Command,
  type CommandEvent,
  type Level,
  type Robot,
  type StepEvent,
  type Cell,
} from "../../types/game";

export const STEP_MS = 420;
export type RunLog = {
  id: number;
  room: string;
  events: StepEvent[];
  status: "running" | "completed" | "cancelled";
  interrupted?: { input: CommandEvent; before: Robot; at: Robot };
};
export type Frame = {
  program: readonly Command[];
  input: CommandEvent;
  before: Robot;
  next?: Cell;
  duration: number;
  reduced: boolean;
};
export type PlayerState = {
  level: Level;
  robot: Robot;
  history: RunLog[];
  frame?: Frame;
  hasCollision: boolean;
};

// One timer and one active ID per mounted room session. Never expose the planned
// end of a command until its final visible step has been presented.
export class RobotPlayer {
  private serial = 0;
  private activeId: number | null = null;
  private timer?: ReturnType<typeof setTimeout>;
  private state: PlayerState;
  private listeners = new Set<() => void>();
  constructor(level: Level) {
    this.state = {
      level,
      robot: { ...level.robot },
      history: [],
      hasCollision: false,
    };
  }
  getSnapshot = () => this.state;
  subscribe = (notify: () => void) => {
    this.listeners.add(notify);
    return () => {
      this.listeners.delete(notify);
    };
  };
  private publish(patch: Partial<PlayerState>) {
    this.state = { ...this.state, ...patch };
    this.listeners.forEach((notify) => notify());
  }
  private stop() {
    this.activeId = null;
    clearTimeout(this.timer);
    this.timer = undefined;
  }
  dispose = () => {
    this.stop();
    this.listeners.clear();
  };
  reset = (level = this.state.level) => {
    this.stop();
    const { frame, robot, history } = this.state;
    const [last, ...older] = history;
    const cancelled: RunLog | undefined = frame && {
      ...last,
      status: "cancelled",
      interrupted: { input: frame.input, before: frame.before, at: robot },
    };
    this.publish({
      level,
      robot: { ...level.robot },
      frame: undefined,
      hasCollision: false,
      history: cancelled ? [cancelled, ...older] : history,
    });
  };
  play(commands: readonly Command[], reduced: boolean) {
    if (this.activeId !== null || !commands.length) return false;
    const { level, robot, history } = this.state;
    const id = ++this.serial;
    const inputs = commands.map((command, index): CommandEvent => ({
      command: { ...command },
      runId: id,
      line: index + 1,
      source: "sample",
    }));
    const program = inputs.map(({ command }) => command);
    const { results } = simulateSequence(level, robot, inputs);
    this.activeId = id;
    let run: RunLog = { id, room: level.title, status: "running", events: [] };
    const duration = reduced ? 70 : STEP_MS;
    let current = robot;
    let collision = false;
    const present = (index: number, step: number) => {
      const { event, path } = results[index];
      const input = inputs[index];
      const next = path[step];
      this.timer = setTimeout(() => {
        if (!acceptsResult(this.activeId, input)) return;
        if (step + 1 < path.length) {
          current = { ...current, ...next };
          present(index, step + 1);
          return;
        }
        current = event.after;
        collision ||= event.status === "blocked";
        run = { ...run, events: [...run.events, event] };
        if (index + 1 < results.length) {
          present(index + 1, 0);
          return;
        }
        this.stop();
        this.publish({
          robot: current,
          history: [{ ...run, status: "completed" }, ...history],
          frame: undefined,
          hasCollision: collision,
        });
      }, duration);
      this.publish({
        robot: current,
        frame: {
          program,
          input,
          before: event.before,
          next,
          duration,
          reduced,
        },
        history: [run, ...history],
        hasCollision: collision,
      });
    };
    present(0, 0);
    return true;
  }
}
