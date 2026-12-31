import { crystal } from "../levels/crystal";
import type { CaseResult, Lesson } from "../types/learning";

function crystalAt(col: number) {
  return {
    ...crystal,
    robot: { ...crystal.robot },
    goal: { ...crystal.goal, col },
  };
}

const cases = [
  { caseId: "L1.base", level: crystal },
  { caseId: "L1.variant", level: crystalAt(4) },
  { caseId: "L1.transfer", level: crystalAt(6) },
] as const;

export default {
  lessonId: "L1",
  lessonVersion: 1,
  display: {
    title: crystal.title,
    mission: [
      "Chạy thử step() để robot tiến một ô. Thử đi từng bước đến viên pha lê.",
      "Với move(n), thay n bằng số ô muốn đi. Nếu đi quá, dùng move(-1) để lùi một ô mà không quay đầu.",
      "Tìm thấy pha lê mới là bước khám phá. Để qua bài, hãy đi từ ô xuất phát và dừng đúng ô pha lê bằng một lệnh trên mỗi bản đồ. Bạn có thể đổi mã khi đổi bản đồ.",
    ].join(" "),
    code: "step()",
    hints: [
      "Bắt đầu đếm từ ô ngay trước mặt robot, không tính ô xuất phát. Nhớ đếm cả ô có pha lê.",
      "Thay các dòng step() bằng một dòng move(n). Điền số ô vừa đếm vào chỗ n rồi đếm lại khi pha lê đổi chỗ.",
    ],
  },
  cases,
} satisfies Lesson;

// Phản hồi cho một bản đồ, không xác thực nguồn chạy hay cấp tiến độ.
export function evaluateL1Case(
  result: Pick<
    CaseResult,
    "caseId" | "status" | "error" | "blocked" | "trace" | "finalRobot"
  >,
) {
  const { caseId, trace, finalRobot } = result;
  const level = cases.find((c) => c.caseId === caseId)?.level;
  const last = trace.at(-1);
  if (!level || !last || result.status !== "completed" || result.error) {
    return {
      outcome: "retry",
      message: "Hãy chạy lại từ ô xuất phát.",
    } as const;
  }
  if (result.blocked || trace.some((event) => event.status === "blocked")) {
    return {
      outcome: "retry",
      message: "Robot đã va chạm. Hãy thử đi từng ô để xem nơi cần dừng.",
    } as const;
  }

  const { robot, goal } = level;
  const { before, after, command } = last;
  if (
    finalRobot.col !== goal.col ||
    finalRobot.row !== goal.row ||
    after.col !== goal.col ||
    after.row !== goal.row
  ) {
    return {
      outcome: "retry",
      message: "Robot chưa dừng đúng ô pha lê. Hãy đếm lại từ ô xuất phát.",
    } as const;
  }

  const distance = goal.col - robot.col;
  if (
    trace.length === 1 &&
    before.col === robot.col &&
    before.row === robot.row &&
    before.direction === robot.direction &&
    after.direction === robot.direction &&
    finalRobot.direction === robot.direction &&
    command.name === "move" &&
    command.steps === distance &&
    last.requested === distance &&
    last.actual === distance
  ) {
    return {
      outcome: "met",
      message: "Bạn đã đến đúng ô pha lê bằng một lệnh trên bản đồ này!",
    } as const;
  }
  return {
    outcome: "discovered",
    message:
      "Bạn đã tìm thấy pha lê! Giờ hãy thử lại từ ô xuất phát bằng đúng một lệnh.",
  } as const;
}
