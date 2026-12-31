import type { Direction, Command, Robot } from "../../types/game";
export const directions: Record<Direction, string> = {
  right: "sang phải",
  left: "sang trái",
  up: "lên",
  down: "xuống",
};
export function commandLabel(command: Command) {
  return command.name === "move"
    ? `move(${command.steps})`
    : `${command.name}()`;
}
export function poseLabel(robot: Robot) {
  return `(${robot.col},${robot.row}) · ${directions[robot.direction]}`;
}
