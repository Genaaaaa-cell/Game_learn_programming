// @vitest-environment node
import { expect, test } from "vitest";
import { simulateSequence } from "../src/engine/simulation/sequence";
import { curriculum, requiredCaseIds } from "../src/lessons/contract";
import l1, { evaluateL1Case } from "../src/lessons/L1.lesson";
import { lessons } from "../src/lessons/registry";
import { crystal } from "../src/levels/crystal";
import type { CommandEvent, Robot } from "../src/types/game";
import type { Case } from "../src/types/learning";

const [base, variant, transfer] = l1.cases;

function run(
  { caseId, level }: Case,
  moves: number[],
  start: Robot = level.robot,
) {
  const inputs = moves.map((steps, i): CommandEvent => ({
    runId: 1,
    line: i + 1,
    source: "code",
    command: { name: "move", steps },
  }));
  const { results, robot, blocked } = simulateSequence(level, start, inputs);
  return {
    caseId,
    status: "completed" as const,
    blocked,
    finalRobot: robot,
    trace: results.map(({ event }) => event),
  };
}

function expectNoSolution(text: string) {
  for (const solution of ["move(2)", "move(3)", "move(4)"]) {
    expect(text).not.toContain(solution);
  }
}

test("L1 · đăng ký Pha lê gốc, đổi riêng đích và cho đổi mã giữa hai bản", () => {
  expect(lessons.L1).toBe(l1);
  expect(curriculum.L1.mode).toBe("per-case");
  expect(base.level).toBe(crystal);
  expect(base.level).toMatchObject({
    cols: 6,
    rows: 3,
    robot: { col: 2, row: 2, direction: "right" },
    goal: { col: 5, row: 2 },
  });
  expect(variant.level).toEqual({ ...crystal, goal: { col: 4, row: 2 } });
  expect(transfer.level).toEqual({ ...crystal, goal: { col: 6, row: 2 } });
});

test("T09 · chỉ thêm bản chuyển giao sau lời giải, không đưa bản đồ vào lời dẫn", () => {
  expect(requiredCaseIds("L1", false)).toEqual([base.caseId, variant.caseId]);
  expect(requiredCaseIds("L1", true)).toEqual(l1.cases.map((c) => c.caseId));
  const { title, code, mission, hints } = l1.display;
  expect(l1.display).toEqual({ title, code, mission, hints });
  expect(code).toBe("step()");
  expect(mission.indexOf("step()")).toBeGreaterThanOrEqual(0);
  expect(mission.indexOf("move(n)")).toBeGreaterThan(mission.indexOf("step()"));
  expect(mission).toContain("move(-1)");
  expect(hints).toHaveLength(2);
  expectNoSolution(JSON.stringify(l1.display));
});

test("T02 · ba lần step() chỉ khám phá, kể cả khi chạy từng bước rời", () => {
  // Dùng move(1) tương đương step() trên engine Sprint 1.
  const steps = run(base, [1, 1, 1]);
  expect(steps.finalRobot).toMatchObject(base.level.goal);
  const feedback = evaluateL1Case(steps);
  expect(feedback.outcome).toBe("discovered");
  expect(feedback.message).toContain("một lệnh");
  expectNoSolution(feedback.message);
  const lastStep = run(base, [1], steps.trace[1].after);
  expect(evaluateL1Case(lastStep).outcome).toBe("discovered");
});

test.each([
  [base, 3],
  [variant, 2],
  [transfer, 4],
] as const)("T02 · %o chỉ nhận đúng một lệnh từ điểm xuất phát", (map, n) => {
  const result = run(map, [n]);
  expect(result.trace[0].before).toEqual(crystal.robot);
  expect(evaluateL1Case(result).outcome).toBe("met");
  expect(evaluateL1Case(run(map, [1, n - 1])).outcome).toBe("discovered");
  expect(evaluateL1Case(run(map, [n - 1])).outcome).toBe("retry");
});

test("Đi qua đích không đạt; lùi lại đúng ô chỉ được tính là khám phá", () => {
  const overshoot = run(base, [4]);
  expect(overshoot.finalRobot.col).toBe(6);
  const feedback = evaluateL1Case(overshoot);
  expect(feedback.outcome).toBe("retry");
  expectNoSolution(feedback.message);
  const back = run(base, [4, -1]);
  expect(back.finalRobot).toEqual({ ...base.level.goal, direction: "right" });
  expect(evaluateL1Case(back).outcome).toBe("discovered");
  expect(evaluateL1Case(run(variant, [3])).outcome).toBe("retry");
});

test("Va biên ngay ô pha lê không đạt dù vị trí cuối trùng đích", () => {
  const collision = run(transfer, [5]);
  expect(collision.blocked).toBe(true);
  expect(collision.finalRobot).toMatchObject(transfer.level.goal);
  expect(evaluateL1Case(collision).outcome).toBe("retry");
  expect(evaluateL1Case({ ...collision, blocked: false }).outcome).toBe(
    "retry",
  );
});

test("Không nhận sai bản đồ, sai điểm xuất phát, lượt trống hoặc bị gián đoạn", () => {
  const result = run(base, [3]);
  const [event] = result.trace;
  const before = { ...event.before, col: 3 };
  expect(
    evaluateL1Case({ ...result, trace: [{ ...event, before }] }).outcome,
  ).not.toBe("met");
  expect(evaluateL1Case({ ...result, caseId: variant.caseId }).outcome).toBe(
    "retry",
  );
  expect(evaluateL1Case(run(base, [])).outcome).toBe("retry");
  for (const status of ["cancelled", "timeout", "error"] as const) {
    expect(evaluateL1Case({ ...result, status }).outcome).toBe("retry");
  }
});
