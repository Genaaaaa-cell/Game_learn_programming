import { curriculum, requiredCaseIds } from "../../src/lessons/contract";
import { corner } from "../../src/levels/corner";
import { crystal, samples } from "../../src/levels/crystal";
import type {
  Attempt,
  CaseResult,
  CheckPlan,
  Lesson,
  LessonId,
} from "../../src/types/learning";

// Synthetic envelopes, not actual lessons or solutions. Each call is independent.
export function learningFixture(
  lessonId: LessonId = "L3",
  solutionShown = false,
) {
  const ref = { lessonId, lessonVersion: 1 };
  const program = { attemptId: "demo", codeRevision: "revision-1" };
  const lesson: Lesson = {
    ...ref,
    display: { title: "Phòng thử", mission: "Quan sát robot.", code: "" },
    cases: requiredCaseIds(lessonId, true).map((caseId, i) => ({
      caseId,
      level: structuredClone(i % 2 ? corner : crystal),
      steps: curriculum[lessonId].requiresSteps ? i + 1 : undefined,
    })),
  };
  const plan: CheckPlan = {
    ...ref,
    solutionShown,
    runs: requiredCaseIds(lessonId, solutionShown).map((caseId, i) => ({
      ...program,
      caseId,
      runId: i + 1,
    })),
  };
  const valid: Attempt = {
    ...ref,
    ...program,
    source: "fixture",
    cases: plan.runs.map((run) => {
      const event = {
        ...structuredClone(samples.success),
        runId: run.runId,
        // Sprint 1 reports actual/requested, unlike the static Sprint 0 sample.
        message: "Robot đã đi 1/1 ô.",
      };
      return {
        ...run,
        status: "completed",
        finalRobot: event.after,
        blocked: false,
        trace: [event],
        evidence: { source: "fixture", uses: [] },
      };
    }),
  };
  const [first, ...rest] = valid.cases;
  function interrupted(
    status: Exclude<CaseResult["status"], "completed">,
  ): Attempt {
    return {
      ...valid,
      cases: [
        {
          ...first,
          status,
          evidence: null,
          trace: [],
          finalRobot: first.trace[0].before,
          error:
            status === "error"
              ? { ...samples.error, runId: first.runId }
              : undefined,
        },
        ...rest,
      ],
    };
  }
  const expired = { attemptId: "previous" };
  return {
    lesson,
    plan,
    valid,
    error: interrupted("error"),
    cancelled: interrupted("cancelled"),
    timeout: interrupted("timeout"),
    missing: { ...valid, cases: rest },
    wrongVersion: { ...valid, lessonVersion: ref.lessonVersion + 1 },
    late: {
      ...valid,
      ...expired,
      cases: valid.cases.map((c) => ({ ...c, ...expired })),
    },
  };
}
