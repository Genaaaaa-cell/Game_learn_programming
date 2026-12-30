import type {
  Cell,
  CommandEvent,
  Direction,
  GameMap,
  Robot,
  StepEvent,
} from "../../types/game";

export type CommandResult = { event: StepEvent; path: Cell[] };
const delta: Record<Direction, Cell> = {
  right: { col: 1, row: 0 },
  down: { col: 0, row: 1 },
  left: { col: -1, row: 0 },
  up: { col: 0, row: -1 },
};

const clockwise: Record<Direction, Direction> = {
  right: "down",
  down: "left",
  left: "up",
  up: "right",
};

function nextCell(robot: Robot, sign: number): Cell {
  const vector = delta[robot.direction];
  return {
    col: robot.col + vector.col * sign,
    row: robot.row + vector.row * sign,
  };
}

export function simulateCommand(
  map: GameMap,
  start: Robot,
  input: CommandEvent,
): CommandResult {
  const before = { ...start };
  const { command } = input;
  if (command.name === "turn_right") {
    return {
      event: {
        ...input,
        before,
        after: { ...before, direction: clockwise[before.direction] },
        actual: 0,
        requested: 0,
        status: "success",
        message: "Robot đã rẽ phải 90° tại chỗ.",
      },
      path: [],
    };
  }
  if (!Number.isSafeInteger(command.steps))
    throw new RangeError("Số bước phải là số nguyên an toàn.");
  const requested = Math.abs(command.steps);
  const sign = Math.sign(command.steps);
  const path: Cell[] = [];
  const after = { ...before };
  let reason: "wall" | "boundary" | undefined;
  while (path.length < requested) {
    const cell = nextCell(after, sign);
    if (
      cell.col < 1 ||
      cell.row < 1 ||
      cell.col > map.cols ||
      cell.row > map.rows
    ) {
      reason = "boundary";
      break;
    }
    if (map.walls.some((w) => w.col === cell.col && w.row === cell.row)) {
      reason = "wall";
      break;
    }
    path.push(cell);
    Object.assign(after, cell);
  }
  const actual = path.length;
  const summary = `Robot đã ${sign < 0 ? "lùi" : "đi"} ${actual}/${requested} ô`;
  const contact = reason === "wall" ? "gặp tường" : "chạm biên";
  const event: StepEvent = {
    ...input,
    before,
    after,
    actual,
    requested,
    ...(reason
      ? {
          status: "blocked" as const,
          reason,
          message: `${summary} thì ${contact}.`,
        }
      : { status: "success" as const, message: `${summary}.` }),
  };
  return { event, path };
}
