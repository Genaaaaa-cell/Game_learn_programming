import { acceptsResult } from "../types/game";
import type {
  Attempt,
  CaseId,
  CaseResult,
  CheckPlan,
  LessonId,
  RunRef,
} from "../types/learning";

export const curriculum = {
  L1: {
    mode: "per-case",
    requiresSteps: false,
    required: ["L1.base", "L1.variant"],
    afterSolution: ["L1.transfer"],
  },
  L2: {
    mode: "per-case",
    requiresSteps: false,
    required: ["L2.up", "L2.down"],
    afterSolution: ["L2.transfer-up", "L2.transfer-down"],
  },
  L3: {
    mode: "one-program",
    requiresSteps: true,
    required: ["L3.short", "L3.long"],
    afterSolution: ["L3.transfer"],
  },
  L4: {
    mode: "one-program",
    requiresSteps: true,
    required: ["L4.clear", "L4.wall"],
    afterSolution: ["L4.transfer-clear", "L4.transfer-wall"],
  },
  L5: {
    mode: "one-program",
    requiresSteps: true,
    required: ["L5.a", "L5.b"],
    afterSolution: ["L5.transfer"],
  },
} as const satisfies Record<
  LessonId,
  {
    mode: "per-case" | "one-program";
    requiresSteps: boolean;
    required: readonly CaseId[];
    afterSolution: readonly CaseId[];
  }
>;

export function requiredCaseIds(
  id: LessonId,
  solutionShown: boolean,
): readonly CaseId[] {
  const { required, afterSolution } = curriculum[id];
  return solutionShown ? [...required, ...afterSolution] : required;
}

export function hasExactCases(
  ids: readonly CaseId[],
  cases: readonly { caseId: CaseId }[],
) {
  const actual = new Set(cases.map(({ caseId }) => caseId));
  return cases.length === ids.length && ids.every((id) => actual.has(id));
}

function matchesRun(run: RunRef, result: CaseResult) {
  const { trace, finalRobot } = result;
  const end = trace.at(-1)?.after;
  return (
    Number.isSafeInteger(run.runId) &&
    run.runId > 0 &&
    acceptsResult(run.runId, result) &&
    result.attemptId === run.attemptId &&
    result.codeRevision === run.codeRevision &&
    result.status === "completed" &&
    !result.error &&
    result.blocked === false &&
    result.evidence?.source === "runtime" &&
    result.evidence.uses.every(
      ({ line, traceIndices }) =>
        Number.isSafeInteger(line) &&
        line > 0 &&
        traceIndices.every(
          (i) => Number.isSafeInteger(i) && i >= 0 && i < trace.length,
        ),
    ) &&
    end !== undefined &&
    end.col === finalRobot.col &&
    end.row === finalRobot.row &&
    end.direction === finalRobot.direction &&
    trace.every(
      (event) =>
        acceptsResult(run.runId, event) &&
        Number.isSafeInteger(event.line) &&
        event.line > 0 &&
        event.source === "code" &&
        event.status === "success",
    )
  );
}

// Data integrity only: neither attainment, Python skill nor a progress write.
export function matchesCheck(
  plan: CheckPlan | null,
  attempts: readonly Attempt[],
): boolean {
  if (!plan) return false;
  const { lessonId, lessonVersion, solutionShown, runs } = plan;
  if (
    !Number.isSafeInteger(lessonVersion) ||
    lessonVersion < 1 ||
    !hasExactCases(requiredCaseIds(lessonId, solutionShown), runs) ||
    (curriculum[lessonId].mode === "one-program" && attempts.length !== 1)
  )
    return false;

  const pending = new Map(runs.map((run) => [run.caseId, run]));
  const seen = new Set<string>();
  for (const attempt of attempts) {
    const { attemptId, codeRevision, cases } = attempt;
    if (
      attempt.lessonId !== lessonId ||
      attempt.lessonVersion !== lessonVersion ||
      attempt.source !== "runtime" ||
      !attemptId.trim() ||
      !codeRevision.trim() ||
      seen.has(attemptId) ||
      !cases.length ||
      new Set(cases.map((c) => c.runId)).size !== cases.length
    )
      return false;
    seen.add(attemptId);
    for (const result of cases) {
      const run = pending.get(result.caseId);
      if (
        !run ||
        run.attemptId !== attemptId ||
        run.codeRevision !== codeRevision ||
        !matchesRun(run, result)
      )
        return false;
      pending.delete(result.caseId);
    }
  }
  return pending.size === 0;
}
