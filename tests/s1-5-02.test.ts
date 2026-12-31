// @vitest-environment node
import { expect, test, vi } from "vitest";
import { normalizeCommand } from "../src/engine/simulation/commands";
import {
  frontIsClear,
  simulateCommand,
} from "../src/engine/simulation/movement";
import { simulateSequence } from "../src/engine/simulation/sequence";
import { commandLabel } from "../src/features/game/labels";
import { RobotPlayer, STEP_MS } from "../src/features/game/player";
import type { Command, CommandEvent, GameMap } from "../src/types/game";
import { learningFixture } from "./fixtures/s1-5-01";

const [{ level: crystal }, { level: corner }] =
  learningFixture("L2").lesson.cases;
const left = { name: "turn_left" } as const;
const right = { name: "turn_right" } as const;
const step = { name: "step" } as const;
const move = (steps: number): Command => ({ name: "move", steps });
const input = (command: Command, line = 7): CommandEvent => ({
  runId: 42,
  line,
  source: "code",
  command,
});

test.each(["code", "repeat", "sample"] as const)(
  "Rẽ trái rồi step giữ nguyên ID, dòng và lệnh của nguồn %s",
  (source) => {
    const inputs = [input(left), input(step, 12)].map((event) => ({
      ...event,
      source,
    }));
    const original = structuredClone(inputs);
    const run = simulateSequence(crystal, crystal.robot, inputs);
    expect(inputs).toEqual(original);
    expect(run.results.map(({ event }) => event)).toMatchObject(original);
    expect(run.results[0]).toMatchObject({
      path: [],
      event: {
        before: crystal.robot,
        after: { col: 2, row: 2, direction: "up" },
        requested: 0,
        actual: 0,
        message: "Robot đã rẽ trái 90° tại chỗ.",
      },
    });
    expect(run.robot).toEqual({ col: 2, row: 1, direction: "up" });
    const snapshot = structuredClone(run);
    expect(frontIsClear(crystal, run.robot)).toBe(false);
    expect(run).toEqual(snapshot);
    expect(run.results).toHaveLength(2);
    expect(run.blocked).toBe(false);
  },
);

test.each([
  ["right", "up", 3, 2],
  ["down", "right", 2, 3],
  ["left", "down", 1, 2],
  ["up", "left", 2, 1],
] as const)(
  "Hướng %s · rẽ trái, đi, lùi và cảm biến khớp ô trước",
  (direction, turned, col, row) => {
    const map: GameMap = { cols: 3, rows: 3, walls: [] };
    const start = Object.freeze({ col: 2, row: 2, direction });
    const ahead = { col, row, direction };
    expect(simulateCommand(map, start, input(left)).event.after).toEqual({
      ...start,
      direction: turned,
    });
    expect(frontIsClear(map, start)).toBe(true);
    const walked = simulateCommand(map, start, input(step));
    const one = simulateCommand(map, start, input(move(1)));
    expect(walked).toEqual({ ...one, event: { ...one.event, command: step } });
    expect(walked.event.after).toEqual(ahead);
    expect(simulateCommand(map, ahead, input(move(-1))).event.after).toEqual(
      start,
    );

    const wallMap = { ...map, walls: [{ col, row }] };
    for (const [level, robot, reason] of [
      [wallMap, start, "wall"],
      [map, ahead, "boundary"],
    ] as const) {
      expect(frontIsClear(level, robot)).toBe(false);
      for (const command of [step, move(1)]) {
        expect(simulateCommand(level, robot, input(command))).toMatchObject({
          path: [],
          event: {
            status: "blocked",
            reason,
            actual: 0,
            requested: 1,
            after: robot,
            command,
          },
        });
      }
    }
  },
);

test("Rẽ phải rồi trái trên cùng dòng trả lại tư thế ban đầu", () => {
  const run = simulateSequence(crystal, crystal.robot, [
    input(right),
    input(left),
  ]);
  expect(run.robot).toEqual(crystal.robot);
  expect(run.results.map(({ event }) => event.line)).toEqual([7, 7]);
});

test("Cảm biến đọc tư thế vừa cập nhật, không tính việc thấy tường là va chạm", () => {
  const approach = simulateCommand(corner, corner.robot, input(move(3)));
  const atWall = approach.event.after;
  expect(frontIsClear(corner, atWall)).toBe(false);
  expect(approach.event.status).toBe("success");
  const turned = simulateCommand(corner, atWall, input(left)).event.after;
  expect(frontIsClear(corner, turned)).toBe(true);
  const moved = simulateCommand(corner, turned, input(step)).event.after;
  expect(frontIsClear(corner, moved)).toBe(false);
});

test("Chỉ chuẩn hóa step cho mô phỏng, nhãn vẫn theo lệnh gốc", () => {
  expect(normalizeCommand(step)).toEqual(move(1));
  expect(normalizeCommand(left)).toEqual(left);
  expect([step, left, right, move(-1)].map(commandLabel)).toEqual([
    "step()",
    "turn_left()",
    "turn_right()",
    "move(-1)",
  ]);
});

test("RobotPlayer · một nhịp rẽ trái; hủy step không ghi bước dở hoặc làm sai lượt mới", () => {
  vi.useFakeTimers();
  try {
    const player = new RobotPlayer(crystal);
    player.play([left, step], false);
    vi.advanceTimersByTime(STEP_MS);
    expect(player.getSnapshot().robot.direction).toBe("up");
    player.reset();
    expect(vi.getTimerCount()).toBe(0);
    player.play([left, step], true);
    vi.runAllTimers();
    expect(player.getSnapshot()).toMatchObject({
      robot: { col: 2, row: 1, direction: "up" },
      hasCollision: false,
      history: [
        {
          id: 2,
          status: "completed",
          events: [{ command: left }, { command: step }],
        },
        {
          id: 1,
          status: "cancelled",
          events: [{ command: left }],
          interrupted: { input: { command: step } },
        },
      ],
    });
  } finally {
    vi.useRealTimers();
  }
});
