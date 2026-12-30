// @vitest-environment node
import { test, expect } from "vitest";
import { simulateSequence } from "../src/engine/simulation/sequence";
import { corner } from "../src/levels/corner";
import { crystal } from "../src/levels/crystal";
import type { CommandEvent, Level } from "../src/types/game";

function run(map: Level, ...actions: (number | "right")[]) {
  const inputs = actions.map((action, i): CommandEvent => ({
    runId: 17,
    line: i + 1,
    source: "sample",
    command:
      action === "right"
        ? { name: "turn_right" }
        : { name: "move", steps: action },
  }));
  const original = structuredClone({ inputs, map });
  const result = simulateSequence(map, map.robot, inputs);
  expect({ inputs, map }).toEqual(original);
  expect(result.results.map((r) => r.event)).toMatchObject(inputs);
  return result;
}

test("M04 · chạm biên khi lùi", () => {
  const { robot, results } = run(crystal, -5);
  expect(robot).toEqual({ col: 1, row: 2, direction: "right" });
  expect(results[0].event).toMatchObject({
    status: "blocked",
    reason: "boundary",
    actual: 1,
    requested: 5,
  });
});
test("M07 · vừa đến sát tường chưa phải va chạm", () => {
  const { robot, blocked, results } = run(corner, 3);
  expect(robot).toEqual({ col: 5, row: 2, direction: "right" });
  expect(blocked).toBe(false);
  expect(results[0].event.status).toBe("success");
});
test("M08 · không xuyên qua tường dù ở sát bên", () => {
  const { results } = run(corner, 3, 1);
  expect(results[1]).toMatchObject({
    path: [],
    event: {
      before: results[0].event.after,
      after: results[0].event.after,
      reason: "wall",
      actual: 0,
      requested: 1,
    },
  });
});
test.each([
  [99, true, "M09"],
  [3, false, "M10"],
] as const)("%s ô, xoay, đi 2 · có va chạm: %s · %s", (...[n, blocked]) => {
  const seq = run(corner, n, "right", 2);
  expect(seq.robot).toEqual({ col: 5, row: 4, direction: "down" });
  expect(seq.blocked).toBe(blocked);
  expect(seq.results).toHaveLength(3);
  const [walk, turn, finish] = seq.results;
  expect(walk.event).toMatchObject({
    requested: n,
    actual: 3,
    ...(blocked
      ? { status: "blocked", reason: "wall" }
      : { status: "success" }),
  });
  expect(turn.event.before).toEqual(walk.event.after);
  expect(finish.event.before).toEqual(turn.event.after);
  expect(finish.event.status).toBe("success");
  expect(finish.path).toEqual([
    { col: 5, row: 3 },
    { col: 5, row: 4 },
  ]);
});
test("M11 · va tường phía sau khi đã quay mặt trái", () => {
  const { robot, results } = run(corner, 3, "right", "right", -1);
  expect(robot).toEqual({ col: 5, row: 2, direction: "left" });
  expect(results[3].event).toMatchObject({
    status: "blocked",
    reason: "wall",
    actual: 0,
    requested: 1,
  });
});
test("Pha lê đi xuyên ô đích, chỉ dừng ở biên; chi phí không theo số bước yêu cầu", () => {
  const { robot, results } = run(crystal, Number.MAX_SAFE_INTEGER);
  expect(robot.col).toBe(6);
  expect(results[0].event).toMatchObject({ actual: 4, reason: "boundary" });
  expect(results[0].path).toHaveLength(4);
});
test("không trộn ID trong cùng chuỗi", () => {
  const input: CommandEvent = {
    line: 7,
    source: "repeat",
    command: { name: "move", steps: 1 },
    runId: 1,
  };
  expect(() =>
    simulateSequence(corner, corner.robot, [input, { ...input, runId: 2 }]),
  ).toThrow(RangeError);
});
