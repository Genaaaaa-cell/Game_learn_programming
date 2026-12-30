import type { CommandEvent, GameMap, Robot } from "../../types/game";
import { simulateCommand, type CommandResult } from "./movement";

// Compute once, then let the presenter decide when each step is visible.
export function simulateSequence(
  map: GameMap,
  start: Robot,
  inputs: readonly CommandEvent[],
) {
  const results: CommandResult[] = [];
  let robot = { ...start };
  for (const input of inputs) {
    if (input.runId !== inputs[0].runId)
      throw new RangeError("Không ghép lệnh từ nhiều lượt.");
    const result = simulateCommand(map, robot, input);
    results.push(result);
    robot = result.event.after;
  }
  return {
    robot,
    results,
    blocked: results.some(({ event }) => event.status === "blocked"),
  };
}
