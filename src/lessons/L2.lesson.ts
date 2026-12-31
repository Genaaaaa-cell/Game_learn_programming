import { corner } from "../levels/corner";
import type { Cell, Level, StepEvent } from "../types/game";
import type { Case, CaseResult, Lesson } from "../types/learning";

function reflect<T extends Cell>(cell: T) {
  return { ...cell, row: corner.rows + 1 - cell.row };
}

const upperCorner = {
  ...corner,
  title: "Góc rẽ phía trên",
  mission: "Rẽ trái để đến trạm cấp điện và dừng lại khi nhìn lên ↑.",
  robot: reflect(corner.robot),
  goal: reflect(corner.goal),
  walls: corner.walls.map(reflect),
} satisfies Level;

function transfer(level: Level): Level {
  return {
    ...level,
    robot: { ...level.robot },
    goal: { ...level.goal, col: 4 },
    walls: level.walls.map((wall) => ({ ...wall, col: 5 })),
  };
}

const cases = [
  { caseId: "L2.up", level: upperCorner, requiredDirection: "up" },
  { caseId: "L2.down", level: corner, requiredDirection: "down" },
  {
    caseId: "L2.transfer-up",
    level: transfer(upperCorner),
    requiredDirection: "up",
  },
  {
    caseId: "L2.transfer-down",
    level: transfer(corner),
    requiredDirection: "down",
  },
] satisfies Case[];

export default {
  lessonId: "L2",
  lessonVersion: 1,
  display: {
    title: "Định hướng",
    mission:
      "Trạm trên: rẽ trái và dừng ở trạm, nhìn lên ↑. Trạm dưới: rẽ phải và dừng ở trạm, nhìn xuống ↓. Bạn có thể viết chương trình riêng cho từng bản đồ. Đừng chạm tường hoặc biên.",
    code: corner.code,
    hints: [
      "Mũi tên chỉ hướng robot nhìn. Trái và phải tính theo robot, không theo hai mép màn hình.",
      "Khi đang nhìn sang phải →, turn_left() xoay robot lên ↑, còn turn_right() xoay robot xuống ↓.",
      "Rẽ chỉ xoay tại chỗ. Hãy đếm ô trống rồi dùng move(n) để tiến theo hướng mới.",
    ],
  },
  cases,
} satisfies Lesson;

// Only the fields needed by L2. The 01 command union predates turn_left.
type JourneyStep = Pick<StepEvent, "before" | "after" | "status"> & {
  command: { name: StepEvent["command"]["name"] | "turn_left" };
  reason?: Extract<StepEvent, { status: "blocked" }>["reason"];
};

type Journey = Pick<
  CaseResult,
  "caseId" | "status" | "blocked" | "finalRobot"
> & {
  trace: readonly JourneyStep[];
};

// null means only that this case meets the content rules, not runtime credit.
export function orientationFeedback(result: Journey): string | null {
  const target = cases.find(({ caseId }) => caseId === result.caseId);
  if (!target || result.status !== "completed")
    return "Hãy chạy trọn hành trình trên bản đồ của bài Định hướng.";

  const collision = result.trace.find((step) => step.status === "blocked");
  if (collision || result.blocked) {
    const obstacle =
      collision?.reason === "wall"
        ? "tường"
        : collision?.reason === "boundary"
          ? "biên bản đồ"
          : "tường hoặc biên bản đồ";
    return `Robot đã chạm ${obstacle}. Hãy đếm lại số ô trống trước khi di chuyển.`;
  }

  const { goal } = target.level;
  const { col, row, direction } = result.finalRobot;
  if (col !== goal.col || row !== goal.row)
    return "Robot cần dừng đúng ở trạm cấp điện.";

  const up = target.requiredDirection === "up";
  if (direction !== target.requiredDirection)
    return `Đã đến trạm! Hãy để robot nhìn ${up ? "lên ↑" : "xuống ↓"} khi dừng.`;

  const turn = up ? "turn_left" : "turn_right";
  const turned = result.trace.some(
    ({ command, before, after }) =>
      command.name === turn && before.direction !== after.direction,
  );
  return turned
    ? null
    : `Hãy dùng ${turn}() để rẽ ${up ? "trái" : "phải"} trong hành trình.`;
}
