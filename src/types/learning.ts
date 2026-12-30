import type { Direction, GameError, Level, Robot, StepEvent } from "./game";

export type LessonId = "L1" | "L2" | "L3" | "L4" | "L5";
export type CaseId = `${LessonId}.${string}`;
type LessonRef = { lessonId: LessonId; lessonVersion: number };

// Only the display object goes to the lesson list, never the assessment maps.
export type LessonView = Pick<Level, "title" | "mission" | "code"> & {
  hints?: readonly string[];
};
export type Case = {
  caseId: CaseId;
  level: Level;
  steps?: number;
  requiredDirection?: Direction;
};
export type Lesson = LessonRef & {
  display: LessonView;
  cases: readonly Case[];
};

export type AttemptSource =
  "runtime" | "sample" | "preview" | "practice" | "fixture";
type Program = { attemptId: string; codeRevision: string };
export type RunRef = Program & { caseId: CaseId; runId: StepEvent["runId"] };

// Independent snapshot held by the caller, not reconstructed from the reply.
export type CheckPlan = LessonRef & {
  solutionShown: boolean;
  runs: readonly RunRef[];
};

export type Evidence = {
  source: AttemptSource;
  // Syntax nodes linked to the events they actually influenced (zero-based).
  uses: readonly {
    kind: "for" | "range" | "if" | "else" | "front_is_clear";
    line: number;
    traceIndices: readonly number[];
  }[];
};
export type CaseResult = RunRef & {
  status: "completed" | "error" | "cancelled" | "timeout";
  finalRobot: Robot;
  blocked: boolean;
  trace: readonly StepEvent[];
  evidence: Evidence | null;
  error?: GameError;
};
export type Attempt = LessonRef &
  Program & {
    source: AttemptSource;
    cases: readonly CaseResult[];
  };

// Only graded runtime credits belong here. Locks are derived, never persisted.
export type Progress = {
  curriculumVersion: number;
  lessons: Partial<
    Record<
      LessonId,
      {
        lessonVersion: number;
        solutionShown: boolean;
        credits: readonly (RunRef & { source: "runtime" })[];
      }
    >
  >;
};
export type LessonState =
  "locked" | "available" | "needs-variant" | "completed";
export type CameraState = {
  learning: "locked" | "eligible";
  device: "unknown" | "supported" | "unsupported";
};
