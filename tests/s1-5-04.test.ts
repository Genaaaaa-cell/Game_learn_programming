// @vitest-environment node
import { describe, expect, test } from "vitest";
import { simulateSequence } from "../src/engine/simulation/sequence";
import { curriculum, requiredCaseIds } from "../src/lessons/contract";
import lesson, { orientationFeedback } from "../src/lessons/L2.lesson";
import { lessons } from "../src/lessons/registry";
import { corner } from "../src/levels/corner";
import type { CommandEvent } from "../src/types/game";
import type { Case } from "../src/types/learning";

function segment(
  { caseId, level }: Case,
  commands: (number | "turn_right")[],
  start = level.robot,
) {
  const inputs = commands.map((command, i): CommandEvent => ({
    runId: 1,
    line: i + 1,
    source: "code",
    command:
      typeof command === "number"
        ? { name: "move", steps: command }
        : { name: command },
  }));
  const { robot, results, blocked } = simulateSequence(level, start, inputs);
  return {
    caseId,
    status: "completed" as const,
    finalRobot: robot,
    blocked,
    trace: results.map(({ event }) => event),
  };
}

// 01 has no turn_left. Only this turn is a fixture; both walks use Sprint 1.
function upwardFixture(map: Case, across: number, vertical: number) {
  const approach = segment(map, [across]);
  const turn = {
    command: { name: "turn_left" },
    status: "success",
    before: approach.finalRobot,
    after: { ...approach.finalRobot, direction: "up" },
  } as const;
  const finish = segment(map, [vertical], turn.after);
  return {
    ...finish,
    blocked: approach.blocked || finish.blocked,
    trace: [...approach.trace, turn, ...finish.trace],
  };
}

test("L2 · tự đăng ký, hai nhiệm vụ độc lập, thêm hai biến thể sau lời giải", () => {
  expect(lessons.L2).toBe(lesson);
  expect(curriculum.L2.mode).toBe("per-case");
  const ids = lesson.cases.map(({ caseId }) => caseId);
  expect(ids.slice(0, 2)).toEqual(requiredCaseIds("L2", false));
  expect(ids).toEqual(requiredCaseIds("L2", true));
  expect(lesson.cases.find((c) => c.caseId === "L2.down")?.level).toBe(corner);
  expect(Object.keys(lesson.display).sort()).toEqual([
    "code",
    "hints",
    "mission",
    "title",
  ]);
  expect(lesson.display.mission).toContain("rẽ trái");
  expect(lesson.display.mission).toContain("rẽ phải");
  const hints = lesson.display.hints.join(" ");
  for (const word of ["→", "↑", "↓", "màn hình", "turn_left()", "turn_right()"])
    expect(hints).toContain(word);
});

describe.each([
  { id: "L2.up", direction: "up", col: 5 },
  { id: "L2.down", direction: "down", col: 5 },
  { id: "L2.transfer-up", direction: "up", col: 4 },
  { id: "L2.transfer-down", direction: "down", col: 4 },
] as const)("T03 · $id", ({ id, direction, col }) => {
  const map = lesson.cases.find((c) => c.caseId === id);
  if (!map) throw new Error(`Thiếu bản đồ ${id}`);
  const up = direction === "up";
  const row = up ? 3 : 2;
  const goal = { col, row: up ? 1 : 4 };
  const distance = col - 2;
  const journey = (across = distance, vertical = 2) =>
    up
      ? upwardFixture(map, across, vertical)
      : segment(map, [across, "turn_right", vertical]);

  test("đúng kích thước, điểm đầu, tường, trạm và hướng cuối", () => {
    expect(map.requiredDirection).toBe(direction);
    expect(map.level).toMatchObject({
      cols: 6,
      rows: 4,
      robot: { col: 2, row, direction: "right" },
      walls: [{ col: col + 1, row }],
      goal: { ...goal, kind: "station" },
    });
  });

  test("đi đến góc, rẽ đúng chiều rồi tiến hai ô", () => {
    const result = journey();
    expect(result.trace[1]).toMatchObject({
      command: { name: up ? "turn_left" : "turn_right" },
      before: { col, row, direction: "right" },
      after: { col, row, direction },
    });
    expect(result.finalRobot).toEqual({ ...goal, direction });
    expect(orientationFeedback(result)).toBeNull();
  });

  test("đi 99 chạm tường rồi vẫn đến trạm không được tính", () => {
    const result = journey(99);
    expect(result.finalRobot).toEqual({ ...goal, direction });
    expect(result.blocked).toBe(true);
    expect(orientationFeedback(result)).toContain("tường");
    expect(orientationFeedback({ ...result, blocked: false })).toContain(
      "tường",
    );
    expect(orientationFeedback({ ...journey(), blocked: true })).not.toBeNull();
  });

  test("vượt biên dù dừng ở đích không được tính", () => {
    const result = journey(distance, 99);
    expect(result.finalRobot).toEqual({ ...goal, direction });
    expect(orientationFeedback(result)).toContain("biên");
  });

  test("phải kết thúc đúng ô và đúng hướng", () => {
    expect(orientationFeedback(journey(distance, 1))).toContain("dừng đúng");
    const result = journey();
    const extra = segment(map, ["turn_right"], result.finalRobot);
    expect(
      orientationFeedback({
        ...extra,
        trace: [...result.trace, ...extra.trace],
      }),
    ).toContain(up ? "↑" : "↓");
  });

  test("thiếu thao tác rẽ tương ứng, dù đúng ô và đúng hướng", () => {
    const result = journey();
    const turn = up ? "turn_left" : "turn_right";
    const trace = result.trace.filter(({ command }) => command.name !== turn);
    expect(orientationFeedback({ ...result, trace })).toContain(turn);
  });
});

test("Ba lần rẽ phải không thay cho thao tác rẽ trái", () => {
  const result = segment(lesson.cases[0], [
    3,
    "turn_right",
    "turn_right",
    "turn_right",
    2,
  ]);
  expect(result.finalRobot).toEqual({ col: 5, row: 1, direction: "up" });
  expect(orientationFeedback(result)).toContain("turn_left()");
});

test("Không ép đường ngắn nhất; không nhận lượt bị hủy", () => {
  const result = segment(lesson.cases[1], [1, -1, 3, "turn_right", 1, 1]);
  expect(orientationFeedback(result)).toBeNull();
  expect(
    orientationFeedback({ ...result, status: "cancelled" }),
  ).not.toBeNull();
});
