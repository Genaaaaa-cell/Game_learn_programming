// @vitest-environment node
import { expect, test } from "vitest";
import { simulateSequence } from "../src/engine/simulation/sequence";
import { matchesCheck, requiredCaseIds } from "../src/lessons/contract";
import { lessons, registerLessons } from "../src/lessons/registry";
import { corner } from "../src/levels/corner";
import { crystal } from "../src/levels/crystal";
import type { Attempt, CaseResult, LessonView } from "../src/types/learning";
import { learningFixture } from "./fixtures/s1-5-01";

// Mock a runtime reply only in this suite, without a runtime, UI or persistence.
function reply(attempt: Attempt): Attempt {
  return {
    ...attempt,
    source: "runtime",
    cases: attempt.cases.map((c) => ({
      ...c,
      evidence: c.evidence && { ...c.evidence, source: "runtime" },
    })),
  };
}

const fixture = learningFixture();
const { lesson, plan, valid } = fixture;
const candidate = reply(valid);

test("UI · chỉ lấy dữ liệu hiển thị và trạng thái lượt từ fixture chung", () => {
  const display: LessonView = lesson.display;
  expect(display).toEqual({
    title: "Phòng thử",
    mission: "Quan sát robot.",
    code: "",
  });
  expect(
    [valid, fixture.error, fixture.cancelled].map((a) => a.cases[0].status),
  ).toEqual(["completed", "error", "cancelled"]);
  expect(fixture.error.cases[0].error?.kind).toBe("SyntaxError");
});

test("Engine · cùng fixture dùng Level và StepEvent của Sprint 1", () => {
  expect(lesson.cases.slice(0, 2).map((c) => c.level)).toEqual([
    crystal,
    corner,
  ]);
  for (const result of valid.cases) {
    const map = lesson.cases.find((c) => c.caseId === result.caseId)?.level;
    if (!map) throw new Error(`Thiếu bản đồ cho ${result.caseId}`);
    const inputs = result.trace.map(({ runId, line, source, command }) => ({
      runId,
      line,
      source,
      command,
    }));
    const simulation = simulateSequence(map, map.robot, inputs);
    expect(simulation.robot).toEqual(result.finalRobot);
    expect(simulation.results.map((r) => r.event)).toEqual(result.trace);
  }
  expect(matchesCheck(plan, [valid])).toBe(false);
  expect(matchesCheck(plan, [candidate])).toBe(true);
});

test("Đăng ký độc lập, không nhập fixture vào danh mục thật", () => {
  const l1 = learningFixture("L1").lesson;
  const index = registerLessons([lesson, l1]);
  expect(index.L1).toBe(l1);
  expect(index.L3).toBe(lesson);
  expect(index.L2).toBeUndefined();
  expect(Object.values(lessons)).not.toContainEqual(lesson);
  expect(() => registerLessons([l1, l1])).toThrow();
  expect(() => registerLessons([{ ...lesson, lessonVersion: 0 }])).toThrow();
  for (const id of ["L3", "L4", "L5"] as const) {
    const entry = learningFixture(id).lesson;
    expect(registerLessons([entry])[id]).toBe(entry);
    for (const steps of [undefined, 0, -1, 1.5, Number.MAX_SAFE_INTEGER + 1]) {
      const cases = entry.cases.map((c, i) =>
        i === entry.cases.length - 1 ? { ...c, steps } : c,
      );
      expect(() => registerLessons([{ ...entry, cases }])).toThrow();
    }
  }
  expect(() =>
    registerLessons([{ ...lesson, cases: lesson.cases.slice(0, -1) }]),
  ).toThrow();
  expect(() =>
    registerLessons([
      { ...lesson, cases: lesson.cases.map(() => lesson.cases[0]) },
    ]),
  ).toThrow();
});

test.each([
  "error",
  "cancelled",
  "timeout",
  "missing",
  "wrongVersion",
  "late",
] as const)("QA · không nhận %s", (key) => {
  expect(matchesCheck(plan, [reply(fixture[key])])).toBe(false);
});

test.each(["sample", "preview", "practice", "fixture"] as const)(
  "Loại nguồn %s ở lượt hoặc bằng chứng",
  (source) => {
    expect(matchesCheck(plan, [{ ...candidate, source }])).toBe(false);
    expect(
      matchesCheck(plan, [
        {
          ...candidate,
          cases: candidate.cases.map((c) => ({
            ...c,
            evidence: { source, uses: [] },
          })),
        },
      ]),
    ).toBe(false);
  },
);

test("Không ghép sai bài, bản mã, lượt, ID trùng hoặc nhận sau reset", () => {
  expect(matchesCheck(null, [candidate])).toBe(false);
  expect(matchesCheck(plan, [{ ...candidate, lessonId: "L2" }])).toBe(false);
  expect(matchesCheck(plan, [{ ...candidate, codeRevision: "edited" }])).toBe(
    false,
  );
  expect(
    matchesCheck({ ...plan, runs: plan.runs.slice(1) }, [
      reply(fixture.missing),
    ]),
  ).toBe(false);
  const runs = plan.runs.map((run) => ({ ...run, runId: 1 }));
  const cases = candidate.cases.map((c) => ({
    ...c,
    runId: 1,
    trace: c.trace.map((e) => ({ ...e, runId: 1 })),
  }));
  expect(matchesCheck({ ...plan, runs }, [{ ...candidate, cases }])).toBe(
    false,
  );
});

test("Dòng nguồn từ 1, chỉ số sự kiện từ 0 và nằm trong trace", () => {
  const [first, second] = candidate.cases;
  function check(line: number, index: number) {
    const uses = [{ kind: "for" as const, line, traceIndices: [index] }];
    const result: CaseResult = {
      ...first,
      evidence: { source: "runtime", uses },
    };
    return matchesCheck(plan, [{ ...candidate, cases: [result, second] }]);
  }
  expect(check(1, 0)).toBe(true);
  for (const line of [0, -1, 1.5, Number.MAX_SAFE_INTEGER + 1]) {
    expect(check(line, 0)).toBe(false);
    const trace = first.trace.map((event) => ({ ...event, line }));
    expect(
      matchesCheck(plan, [
        { ...candidate, cases: [{ ...first, trace }, second] },
      ]),
    ).toBe(false);
  }
  for (const index of [-1, 0.5, first.trace.length]) {
    expect(check(1, index)).toBe(false);
  }
});

test("Từ chối case/event không khớp dù vỏ lượt hợp lệ", () => {
  const [first, second] = candidate.cases;
  const [event] = first.trace;
  const invalid: Partial<CaseResult>[] = [
    { caseId: second.caseId },
    { caseId: "L5.a" },
    { runId: 99 },
    { attemptId: "other" },
    { codeRevision: "edited" },
    { evidence: null },
    {
      evidence: {
        source: "runtime",
        uses: [{ kind: "for", line: 1, traceIndices: [first.trace.length] }],
      },
    },
    { status: "cancelled" },
    { status: "error" },
    { status: "timeout" },
    { blocked: true },
    { finalRobot: event.before },
    { trace: [] },
    { trace: [{ ...event, runId: 99 }] },
    { trace: [{ ...event, source: "sample" }] },
    { trace: [{ ...event, source: "repeat" }] },
    { trace: [{ ...event, status: "blocked", reason: "wall" }] },
  ];
  for (const patch of invalid) {
    const cases = [{ ...first, ...patch }, second];
    expect(
      matchesCheck(plan, [{ ...candidate, cases }]),
      JSON.stringify(patch),
    ).toBe(false);
  }
});

test.each(["L1", "L2", "L3", "L4", "L5"] as const)(
  "%s · đủ bộ, không phụ thuộc thứ tự, phân biệt một lượt và từng case",
  (id) => {
    const normal = learningFixture(id);
    const after = learningFixture(id, true);
    const attempt = reply(normal.valid);
    expect(requiredCaseIds(id, false)).toHaveLength(2);
    expect(
      matchesCheck(normal.plan, [
        { ...attempt, cases: [...attempt.cases].reverse() },
      ]),
    ).toBe(true);
    expect(matchesCheck(after.plan, [attempt])).toBe(false);
    expect(matchesCheck(after.plan, [reply(after.valid)])).toBe(true);
    const runs = normal.plan.runs.map((run, i) => ({
      ...run,
      attemptId: `attempt-${i}`,
      codeRevision: `revision-${i}`,
    }));
    const split = runs.map((run, i) => ({
      ...attempt,
      attemptId: run.attemptId,
      codeRevision: run.codeRevision,
      cases: [{ ...attempt.cases[i], ...run }],
    }));
    expect(matchesCheck({ ...normal.plan, runs }, split)).toBe(
      id === "L1" || id === "L2",
    );
  },
);
