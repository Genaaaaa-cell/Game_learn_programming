import { useSyncExternalStore } from "react";
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { Board } from "../src/components/game/Board";
import { RobotPlayer, STEP_MS } from "../src/features/game/player";
import { corner } from "../src/levels/corner";
import { crystal } from "../src/levels/crystal";

function Animated({ player }: { player: RobotPlayer }) {
  const state = useSyncExternalStore(player.subscribe, player.getSnapshot);
  return <Board level={state.level} robot={state.robot} frame={state.frame} />;
}
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

test("M01 · theo từng ô, giữ đích riêng và một robot duy nhất", () => {
  vi.useFakeTimers();
  const player = new RobotPlayer(crystal);
  const view = render(<Animated player={player} />);
  act(() => {
    player.play([{ name: "move", steps: 3 }], false);
  });
  expect(view.container.querySelector(".walking")).not.toBeNull();
  for (const col of [2, 3, 4, 5]) {
    expect(screen.getAllByRole("img", { name: /Robot tại/ })).toHaveLength(1);
    expect(
      screen.getByRole("img", { name: `Robot tại (${col},2), nhìn sang phải` }),
    ).toBeTruthy();
    if (col < 5)
      act(() => {
        vi.advanceTimersByTime(STEP_MS);
      });
  }
  expect(screen.getByRole("img", { name: "Pha lê" })).toBeTruthy();
  expect(view.container.querySelector(".walking")).toBeNull();
});
test("M05 · đủ bốn hướng trên 24 ô, chế độ giảm chuyển động không tạo hoạt ảnh", () => {
  vi.useFakeTimers();
  const p = new RobotPlayer(corner);
  const { container } = render(<Animated player={p} />);
  expect(container.querySelectorAll(".tile")).toHaveLength(24);
  expect(screen.getByRole("img", { name: "Trạm cấp điện" })).toBeTruthy();
  for (const dir of ["xuống", "sang trái", "lên", "sang phải"]) {
    act(() => {
      p.play([{ name: "turn_right" }], true);
    });
    expect(container.querySelector(".turning")).toBeNull();
    act(() => {
      vi.runAllTimers();
    });
    expect(
      screen.getByRole("img", { name: `Robot tại (2,2), nhìn ${dir}` }),
    ).toBeTruthy();
  }
  act(() => {
    p.play([{ name: "move", steps: 2 }], true);
  });
  expect(container.querySelector(".walking")).toBeNull();
  act(() => {
    p.reset();
  });
  expect(vi.getTimerCount()).toBe(0);
});
