import type { Level } from "../types/game";

// Technical fixture, not an unlockable level.
export const corner = {
  title: "Góc rẽ",
  mission: "Rẽ phải ở góc để đến trạm cấp điện.",
  code: "move(1)",
  cols: 6,
  rows: 4,
  robot: { col: 2, row: 2, direction: "right" },
  goal: { col: 5, row: 4, kind: "station" },
  walls: [{ col: 6, row: 2 }],
} satisfies Level;
