// Columns and rows start at 1 in the top-left cell.
export type Cell = { col: number; row: number };
export type Direction = "right" | "left" | "up" | "down";
export type Robot = Cell & { direction: Direction };
export type Goal = Cell & { kind?: "crystal" | "station" };
export type GameMap = { cols: number; rows: number; walls: readonly Cell[] };
export type Level = GameMap & {
  title: string;
  mission: string;
  code: string;
  robot: Robot;
  goal: Goal;
};

export type ExecutionState =
  "idle" | "running" | "success" | "blocked" | "error" | "cancelled";
export type Command =
  | { name: "move"; steps: number }
  | { name: "step" }
  | { name: "turn_right" }
  | { name: "turn_left" };
export type CommandEvent = {
  runId: number;
  line: number;
  source: "code" | "repeat" | "sample";
  command: Command;
};

export type StepEvent = CommandEvent & {
  before: Robot;
  after: Robot;
  requested: number;
  actual: number;
  message: string;
} & (
    { status: "success" } | { status: "blocked"; reason: "wall" | "boundary" }
  );

export type GameError = {
  runId: number;
  line: number;
  status: "error";
  kind: "SyntaxError" | "RuntimeError";
  message: string;
};

export function acceptsResult(
  activeRunId: number | null,
  event: { runId: number },
): boolean {
  return activeRunId !== null && activeRunId === event.runId;
}
