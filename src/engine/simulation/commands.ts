import type { Command } from "../../types/game";

// Normalize only for simulation. Keep the original command on the event.
export function normalizeCommand(
  command: Command,
): Exclude<Command, { name: "step" }> {
  switch (command.name) {
    case "step":
      return { name: "move", steps: 1 };
    case "move":
      if (!Number.isSafeInteger(command.steps))
        throw new RangeError("Số bước phải là số nguyên an toàn.");
      return command;
    case "turn_left":
    case "turn_right":
      return command;
    default:
      throw new TypeError("Lệnh không được hỗ trợ.");
  }
}
