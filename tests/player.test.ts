// @vitest-environment node
import { afterEach, beforeEach, test, expect, vi } from "vitest";
import { RobotPlayer, STEP_MS } from "../src/features/game/player";
import { crystal } from "../src/levels/crystal";
import { corner } from "../src/levels/corner";
import type { Command } from "../src/types/game";
const walk = (steps: number): Command => ({ name: "move", steps });
const turn: Command = { name: "turn_right" };
beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

test("M13 · đặt lại sau ô đầu, phát callback cũ ngay trong lượt mới", () => {
  const timers = vi.spyOn(globalThis, "setTimeout");
  const p = new RobotPlayer(crystal);
  p.play([walk(3), turn], false);
  vi.advanceTimersByTime(STEP_MS);
  expect(p.getSnapshot().robot.col).toBe(3);
  const late = timers.mock.calls.at(-1)![0] as () => void;
  p.reset();
  p.reset();
  expect(p.getSnapshot()).toMatchObject({
    robot: crystal.robot,
    frame: undefined,
    history: [
      {
        id: 1,
        status: "cancelled",
        events: [],
        interrupted: { at: { col: 3 } },
      },
    ],
  });
  expect(vi.getTimerCount()).toBe(0);
  p.play([walk(-1)], false);
  const fresh = p.getSnapshot();
  late();
  expect(p.getSnapshot()).toBe(fresh);
  vi.runAllTimers();
  late();
  expect(p.getSnapshot()).toMatchObject({
    robot: { col: 1, row: 2, direction: "right" },
    history: [
      { id: 2, status: "completed" },
      { id: 1, status: "cancelled" },
    ],
  });
});

test("M14 · khóa đồng bộ, một sự kiện mỗi lệnh, không lộ đích trước bước cuối", () => {
  const p = new RobotPlayer(corner);
  expect(p.play([walk(99), turn, walk(2)], false)).toBe(true);
  expect(p.play([walk(99)], false)).toBe(false);
  expect(p.getSnapshot().history[0].events).toHaveLength(0);
  vi.advanceTimersByTime(STEP_MS * 2);
  expect(p.getSnapshot()).toMatchObject({
    robot: { col: 4 },
    hasCollision: false,
    frame: { input: { line: 1 } },
  });
  vi.advanceTimersByTime(STEP_MS);
  expect(p.getSnapshot()).toMatchObject({
    robot: { col: 5, direction: "right" },
    hasCollision: true,
    frame: { input: { line: 2 } },
  });
  vi.advanceTimersByTime(STEP_MS);
  expect(p.getSnapshot()).toMatchObject({
    robot: { direction: "down" },
    frame: { input: { line: 3 } },
  });
  vi.runAllTimers();
  expect(p.getSnapshot()).toMatchObject({
    hasCollision: true,
    history: [
      {
        status: "completed",
        events: [{ actual: 3 }, { actual: 0 }, { actual: 2 }],
      },
    ],
  });
  p.reset();
  expect(p.getSnapshot().hasCollision).toBe(false);
});

test("M15 · thời lượng khác nhau, kết quả giống nhau", () => {
  const finish = (reduced: boolean) => {
    const p = new RobotPlayer(corner);
    p.play([walk(3), turn, walk(2)], reduced);
    vi.runAllTimers();
    return p.getSnapshot();
  };
  expect(finish(true)).toEqual(finish(false));
});

test("đổi phòng hủy lệnh và giữ nhật ký, rời trang gỡ lịch phát", () => {
  const p = new RobotPlayer(corner);
  p.play([walk(99), turn], false);
  vi.advanceTimersByTime(3 * STEP_MS);
  p.reset(crystal);
  vi.runAllTimers();
  expect(p.getSnapshot()).toMatchObject({
    robot: crystal.robot,
    hasCollision: false,
    history: [{ status: "cancelled", events: [{ reason: "wall" }] }],
  });
  p.play([walk(3)], false);
  const update = vi.fn();
  p.subscribe(update);
  p.dispose();
  vi.runAllTimers();
  expect(update).not.toHaveBeenCalled();
  expect(vi.getTimerCount()).toBe(0);
});

test("đầu vào lỗi không tạo timer hoặc lịch sử nửa chừng", () => {
  const p = new RobotPlayer(crystal);
  const original = p.getSnapshot();
  expect(() => p.play([walk(1), walk(1.5)], false)).toThrow(RangeError);
  expect(p.getSnapshot()).toBe(original);
  expect(vi.getTimerCount()).toBe(0);
});
