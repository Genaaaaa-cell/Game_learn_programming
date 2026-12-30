import type { Command } from "../../types/game";

export const move = (steps: number): Command => ({ name: "move", steps });
export const turn: Command = { name: "turn_right" };
export const presets = [
  { title: "Đi 3 ô", commands: [move(3)] },
  { title: "Đi – rẽ – đi", commands: [move(3), turn, move(2)] },
  { title: "Va tường rồi rẽ", commands: [move(99), turn, move(2)] },
];

// This numeric field is independent of the Python editor.
export function signedSteps(value: string) {
  const text = value.trim();
  const digits =
    text.startsWith("-") || text.startsWith("+") ? text.slice(1) : text;
  if (!digits || ![...digits].every((c) => c >= "0" && c <= "9")) return null;
  const n = Number(text);
  return Number.isSafeInteger(n) ? n : null;
}
