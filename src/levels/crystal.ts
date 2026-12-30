import type { GameError, Level, StepEvent } from "../types/game";

export const crystal = {
  title: "Phòng Pha lê",
  mission: "Đưa robot đến viên pha lê.",
  code: "move(1)",
  cols: 6,
  rows: 3,
  robot: { col: 2, row: 2, direction: "right" },
  goal: { col: 5, row: 2 },
  walls: [
    { col: 1, row: 1 },
    { col: 6, row: 3 },
  ],
} satisfies Level;

export const samples = {
  success: {
    runId: 1,
    line: 1,
    source: "code",
    command: { name: "move", steps: 1 },
    before: { ...crystal.robot },
    after: { ...crystal.robot, col: 3 },
    requested: 1,
    actual: 1,
    status: "success",
    message: "Robot đã đi 1 ô.",
  },
  // Future corner room: the wall is one cell beyond the bend.
  blocked: {
    runId: 2,
    line: 1,
    source: "code",
    command: { name: "move", steps: 99 },
    before: { col: 2, row: 2, direction: "right" },
    after: { col: 5, row: 2, direction: "right" },
    requested: 99,
    actual: 3,
    status: "blocked",
    reason: "wall",
    message: "Robot đã đi 3/99 ô thì gặp tường.",
  },
  error: {
    runId: 3,
    line: 1,
    status: "error",
    kind: "SyntaxError",
    message: "Dòng 1: Thiếu dấu ngoặc đóng “)”.",
  },
} satisfies { success: StepEvent; blocked: StepEvent; error: GameError };
