import type {
  Cell,
  CommandEvent,
  Direction,
  GameMap,
  Robot,
  StepEvent,
} from "../../types/game";
import { normalizeCommand } from "./commands";

export type CommandResult = { event: StepEvent; path: Cell[] };
const delta: Record<Direction, Cell> = {
  right: { col: 1, row: 0 },
  down: { col: 0, row: 1 },
  left: { col: -1, row: 0 },
  up: { col: 0, row: -1 },
};

const clockwise: readonly Direction[] = ["right", "down", "left", "up"];

function nextCell(robot: Robot, sign: number): Cell {
  const vector = delta[robot.direction];
  return {
    col: robot.col + vector.col * sign,
    row: robot.row + vector.row * sign,
  };
}

function obstacleAt(map: GameMap, { col, row }: Cell) {
  if (col < 1 || row < 1 || col > map.cols || row > map.rows) return "boundary";
  if (map.walls.some((wall) => wall.col === col && wall.row === row))
    return "wall";
}

export function frontIsClear(map: GameMap, robot: Robot): boolean {
  return obstacleAt(map, nextCell(robot, 1)) === undefined;
}

export function simulateCommand(
  map: GameMap,
  start: Robot,
  input: CommandEvent,
): CommandResult {
  const before = { ...start };
  const command = normalizeCommand(input.command);
  if (command.name !== "move") {
    const right = command.name === "turn_right";
    const index = clockwise.indexOf(before.direction) + (right ? 1 : -1);
    const direction = clockwise[(index + clockwise.length) % clockwise.length];
    return {
      event: {
        ...input,
        before,
        after: { ...before, direction },
        actual: 0,
        requested: 0,
        status: "success",
        message: `Robot đã rẽ ${right ? "phải" : "trái"} 90° tại chỗ.`,
      },
      path: [],
    };
  }
  const requested = Math.abs(command.steps);
  const sign = Math.sign(command.steps);
  const path: Cell[] = [];
  const after = { ...before };
  let reason: "wall" | "boundary" | undefined;
  while (path.length < requested) {
    const cell = nextCell(after, sign);
    reason = obstacleAt(map, cell);
    if (reason) break;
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
