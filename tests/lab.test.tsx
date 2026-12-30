import {
  act,
  cleanup,
  render,
  screen,
  fireEvent,
} from "@testing-library/react";
import { afterEach, beforeAll, beforeEach, expect, test, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { App } from "../src/app/App";
import { STEP_MS } from "../src/features/game/player";

beforeAll(() => {
  Object.defineProperties(Range.prototype, {
    getClientRects: { configurable: true, value: () => [] },
    getBoundingClientRect: { configurable: true, value: () => new DOMRect() },
  });
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
});
beforeEach(() => {
  vi.useFakeTimers();
  render(
    <MemoryRouter initialEntries={["/play"]}>
      <App />
    </MemoryRouter>,
  );
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));
function change(name: string, value: string) {
  fireEvent.change(screen.getByLabelText(name), { target: { value } });
}
function advance(count: number) {
  act(() => {
    vi.advanceTimersByTime(count * STEP_MS);
  });
}
const robot = () =>
  screen.getByRole("img", { name: /Robot tại/ }).getAttribute("aria-label");
const current = () =>
  document.querySelector("[aria-current=step]")?.textContent;

test("M09 · chuỗi góc rẽ, nhật ký theo dòng và nguồn, không báo qua màn", () => {
  change("Bản đồ", "corner");
  change("Chuỗi mẫu", "2");
  click("Chạy chuỗi mẫu");
  expect(current()).toContain("move(99)");
  expect(screen.getByRole("log").textContent).not.toContain("3/99");
  advance(3);
  expect(current()).toContain("turn_right()");
  expect(screen.getByRole("log").textContent).toContain("3/99 ô thì gặp tường");
  advance(1);
  expect(current()).toContain("move(2)");
  advance(2);
  expect(robot()).toBe("Robot tại (5,4), nhìn xuống");
  expect(current()).toBeUndefined();
  expect(screen.getByRole("log").children).toHaveLength(3);
  expect(screen.queryByLabelText("Trạng thái mô phỏng")).toBeNull();
  click("Xem lại hành trình");
  const record = screen.getByRole("article").textContent;
  expect(record).toContain("Gặp tường");
  expect(record).toContain("(5,2) · xuống → (5,4) · xuống");
  expect(record).not.toContain("qua màn");
});
test("M13/M14 · khóa nút, hủy ở ô 1, giữ lịch sử, không chồng hai lượt", () => {
  click("Chạy chuỗi mẫu");
  click("Chạy chuỗi mẫu");
  expect(
    screen.getByRole("button", { name: "Đi" }).hasAttribute("disabled"),
  ).toBe(true);
  advance(1);
  expect(robot()).toContain("(3,2)");
  click("Đặt lại");
  click("Đặt lại");
  expect(current()).toBeUndefined();
  expect(robot()).toContain("(2,2)");
  change("Số bước", "-1");
  click("Đi");
  advance(8);
  expect(robot()).toContain("(1,2)");
  click("Xem lại hành trình");
  const records = screen.getAllByRole("article");
  expect(records).toHaveLength(2);
  expect(records[0].textContent).toContain("#2");
  expect(records[1].textContent).toContain("Đã hủy");
  expect(records[1].textContent).toContain("(3,2)");
});
test("M06 · rẽ rồi lùi bằng nút đơn và giữ hướng, chuyển bản đồ giữa lượt", () => {
  click("Rẽ phải");
  advance(1);
  change("Số bước", "-1");
  click("Đi");
  advance(1);
  expect(robot()).toBe("Robot tại (2,1), nhìn xuống");
  click("Đặt lại");
  click("Chạy chuỗi mẫu");
  advance(1);
  change("Bản đồ", "corner");
  advance(9);
  expect(robot()).toBe("Robot tại (2,2), nhìn sang phải");
  expect(screen.queryByRole("log")).toBeNull();
});
