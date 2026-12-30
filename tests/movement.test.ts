// @vitest-environment node
import { expect, test } from "vitest";
import { crystal } from "../src/levels/crystal";
import { simulateCommand } from "../src/engine/simulation/movement";
import type { CommandEvent, Robot } from "../src/types/game";

function move(steps: number, robot: Robot = crystal.robot) {
  const input: CommandEvent = {
    runId: 1,
    line: 1,
    source: "code",
    command: { name: "move", steps },
  };
  return simulateCommand(crystal, robot, input);
}

test("M01 · đi 3 ô theo thứ tự, không sửa đầu vào; lùi từ đích", () => {
  const start = Object.freeze({ ...crystal.robot });
  const { event, path } = move(3, start);
  expect(path).toEqual([
    { col: 3, row: 2 },
    { col: 4, row: 2 },
    { col: 5, row: 2 },
  ]);
  expect(event).toMatchObject({
    before: { col: 2, row: 2, direction: "right" },
    after: { col: 5, row: 2, direction: "right" },
    requested: 3,
    actual: 3,
    status: "success",
  });
  expect(move(-1, event.after).event.after).toEqual({
    col: 4,
    row: 2,
    direction: "right",
  });
  expect(start).toEqual(crystal.robot);
});

test("M02 · lùi mà không quay đầu", () => {
  const { event, path } = move(-1);
  expect(path).toEqual([{ col: 1, row: 2 }]);
  expect(event).toMatchObject({
    command: { name: "move", steps: -1 },
    requested: 1,
    actual: 1,
    after: { col: 1, row: 2, direction: "right" },
    status: "success",
  });
});

test("M03 · đi 0 ô không chạm vật cản", () => {
  const { event, path } = move(0);
  expect(path).toEqual([]);
  expect(event).toMatchObject({
    status: "success",
    before: crystal.robot,
    after: crystal.robot,
    requested: 0,
    actual: 0,
  });
  expect(event).not.toHaveProperty("reason");
});

test.each([
  ["right", 3, 2],
  ["down", 2, 3],
  ["left", 1, 2],
  ["up", 2, 1],
] as const)("đi và lùi khi nhìn %s", (direction, col, row) => {
  const start = { ...crystal.robot, direction };
  const forward = move(1, start);
  expect(forward.event.after).toEqual({ col, row, direction });
  expect(move(-1, forward.event.after).event.after).toEqual(start);
});

test.each([1.5, NaN, Infinity, -Infinity, Number.MAX_SAFE_INTEGER + 1])(
  "M12 · từ chối %s trước khi thay đổi robot",
  (steps) => {
    const start = Object.freeze({ ...crystal.robot });
    expect(() => move(steps, start)).toThrow(RangeError);
    expect(start).toEqual(crystal.robot);
  },
);

function turn(robot: Robot) {
  return simulateCommand(crystal, robot, {
    runId: 2,
    line: 1,
    source: "code",
    command: { name: "turn_right" },
  });
}

test("M05 · bốn lần xoay tại chỗ", () => {
  let robot: Robot = { ...crystal.robot };
  for (const direction of ["down", "left", "up", "right"]) {
    const { event, path } = turn(Object.freeze(robot));
    expect(event).toMatchObject({
      before: robot,
      after: { ...crystal.robot, direction },
      requested: 0,
      actual: 0,
      status: "success",
    });
    expect(path).toEqual([]);
    robot = event.after;
  }
  expect(robot).toEqual(crystal.robot);
});

test("M06 · xoay rồi lùi không đảo hướng", () => {
  const turned = turn(crystal.robot);
  expect(move(-1, turned.event.after).event.after).toEqual({
    col: 2,
    row: 1,
    direction: "down",
  });
});
