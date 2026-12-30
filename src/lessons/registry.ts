import type { Lesson, LessonId } from "../types/learning";
import { curriculum, hasExactCases, requiredCaseIds } from "./contract";

export function registerLessons(
  entries: readonly Lesson[],
): Readonly<Partial<Record<LessonId, Lesson>>> {
  const index: Partial<Record<LessonId, Lesson>> = {};
  for (const lesson of entries) {
    const { lessonId, lessonVersion, cases } = lesson;
    if (
      !Object.hasOwn(curriculum, lessonId) ||
      index[lessonId] ||
      !Number.isSafeInteger(lessonVersion) ||
      lessonVersion < 1 ||
      !hasExactCases(requiredCaseIds(lessonId, true), cases) ||
      cases.some(({ steps }) =>
        steps === undefined
          ? curriculum[lessonId].requiresSteps
          : !Number.isSafeInteger(steps) || steps < 1,
      )
    ) {
      throw new Error(`Đăng ký bài không hợp lệ hoặc trùng: ${lessonId}`);
    }
    index[lessonId] = lesson;
  }
  return index;
}

// One default export per lesson; no shared manifest or imports from tests.
const modules = import.meta.glob<Lesson>("./*.lesson.ts", {
  eager: true,
  import: "default",
});
export const lessons = registerLessons(Object.values(modules));
