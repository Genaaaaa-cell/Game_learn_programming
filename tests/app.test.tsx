import { afterEach, beforeAll, expect, test } from "vitest";
import { cleanup, render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { App } from "../src/app/App";
import { samples, crystal } from "../src/levels/crystal";
import { acceptsResult } from "../src/types/game";
import { Button } from "../src/components/ui/Controls";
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
afterEach(cleanup);
function open(path = "/") {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}
function button(name: string) {
  return screen.getByRole("button", { name });
}
test("nút Đóng có nhãn trực tiếp, không phủ lời hướng dẫn khi nhận focus", async () => {
  const user = userEvent.setup();
  open();
  await user.tab();
  await user.tab();
  expect(document.activeElement).toBe(button("Bắt đầu chơi"));
  await user.keyboard("{Enter}");
  const close = button("Đóng");
  close.focus();
  expect(close.textContent?.trim()).toBe("Đóng");
  expect(close.querySelector('[role="tooltip"]')).toBeNull();
  await user.keyboard("{Enter}");
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(document.activeElement).toBe(button("Bắt đầu chơi"));
  await user.keyboard("{Enter}");
  expect(screen.getByRole("dialog")).toBeTruthy();
});
test.each(["Gợi ý chủ động", "Để tôi tự khám phá"])(
  "LOST SIGNAL → %s → phòng",
  async (choice) => {
    const user = userEvent.setup();
    open();
    expect(screen.getByRole("heading", { name: "LOST SIGNAL" })).toBeTruthy();
    button("Bắt đầu chơi").focus();
    await user.keyboard("{Enter}");
    await user.click(screen.getByText(choice));
    await user.click(button("Tiếp tục"));
    await user.click(button("Vào phòng"));
    expect(screen.getByText(crystal.mission)).toBeTruthy();
    expect(screen.getByText("Mô phỏng — chưa chạy Python")).toBeTruthy();
    await user.click(button("Cài đặt"));
    expect(
      screen.getByText(choice).closest("button")?.getAttribute("aria-pressed"),
    ).toBe("true");
  },
);
test("preview distinct from scoring, reset retains history", () => {
  open("/play");
  const states = screen.getByRole("combobox", { name: "Trạng thái mô phỏng" });
  const click = (name: string) => fireEvent.click(button(name));
  fireEvent.click(screen.getByText("Xem trước code"));
  expect(screen.getByText(/#1 ·/).textContent).toContain("move(1)");
  fireEvent.change(states, { target: { value: "error" } });
  click("Gợi ý");
  click("Thử tiếp");
  expect(document.querySelector(".python-line-error")).toBeTruthy();
  click("Đặt lại");
  expect(document.querySelector(".python-line-error")).toBeFalsy();
  click("Xem lại hành trình");
  expect(screen.getByText(/#1/).textContent).toContain("move(1)");
});
test("map and event contracts", () => {
  expect(crystal.goal.col - crystal.robot.col).toBe(3);
  expect(crystal.robot).toMatchObject({ row: 2, col: 2, direction: "right" });
  expect(samples.blocked).toMatchObject({
    line: 1,
    actual: 3,
    requested: 99,
    reason: "wall",
  });
  expect(acceptsResult(null, samples.success)).toBe(false);
  expect(acceptsResult(4, samples.error)).toBe(false);
  expect(acceptsResult(1, samples.success)).toBe(true);
});
test("busy and disabled controls cannot submit", () => {
  let n = 0;
  const click = () => n++;
  render(
    <>
      <Button busy onClick={click} />
      <Button disabled onClick={click}>
        Khóa
      </Button>
    </>,
  );
  screen.getAllByRole("button").forEach((b) => fireEvent.click(b));
  expect(n).toBe(0);
});

test("move(3) submitted once per click and shortcut, retained across overlays and reset", async () => {
  const u = userEvent.setup();
  open("/play");
  const input = screen.getByRole("textbox", { name: /Python/ });
  input.focus();
  await u.keyboard("{Control>}a{/Control}");
  await u.paste("move(3)");
  await u.click(screen.getByText("Xem trước code"));
  expect(screen.getByText(/#1 ·/).textContent).toContain("move(3)");
  input.focus();
  await u.keyboard("{Control>}{Enter}{/Control}");
  expect(screen.getByText(/#2 ·/).textContent).toContain("move(3)");
  await u.click(button("Gợi ý"));
  await u.click(button("Thử tiếp"));
  await u.click(button("Cài đặt"));
  await u.click(screen.getByText("Để tôi tự khám phá"));
  await u.click(button("Xong"));
  await u.click(button("Đặt lại"));
  expect(input.textContent).toBe("move(3)");
  await u.click(button("Xem lại hành trình"));
  expect(screen.getAllByText(/#\d/)).toHaveLength(2);
});

// Isolate the real CodeMirror document from the typed command stream.
test("M16 · move(7) chỉ xem trước, lệnh mẫu đi 3 ô và không đổi editor", async () => {
  const u = userEvent.setup();
  open("/play");
  const input = screen.getByRole("textbox", { name: /Python/ });
  input.focus();
  await u.keyboard("{Control>}a{/Control}");
  await u.paste("move(7)");
  await u.click(button("Cài đặt"));
  await u.click(screen.getByRole("checkbox"));
  await u.click(button("Xong"));
  await u.click(button("Chạy chuỗi mẫu"));
  expect(await screen.findByText(/Dòng 1 · Robot đã đi 3\/3/)).toBeTruthy();
  input.focus();
  await u.keyboard("{Control>}{Enter}{/Control}");
  expect(screen.getByText(/#1 ·/).textContent).toContain("move(7)");
  expect(
    screen.getByRole("img", { name: "Robot tại (5,2), nhìn sang phải" }),
  ).toBeTruthy();
  expect(input.textContent).toBe("move(7)");
  await u.click(button("Nhật ký mẫu"));
  expect(screen.getByRole("log").textContent).toContain("3/3");
  await u.click(button("Xem lại hành trình"));
  expect(screen.getAllByRole("article")).toHaveLength(1);
});

test("M12 · nhập sai hoặc không an toàn không tạo lượt", () => {
  open("/play");
  const steps = screen.getByLabelText("Số bước");
  for (const value of [
    "1,5",
    "1.5",
    "NaN",
    "Infinity",
    "9007199254740992",
    "",
    "1e3",
  ]) {
    fireEvent.change(steps, { target: { value } });
    expect(screen.getByRole("alert").textContent).toContain("số nguyên");
    expect(button("Đi").hasAttribute("disabled")).toBe(true);
  }
  expect(
    screen.getByRole("img", { name: "Robot tại (2,2), nhìn sang phải" }),
  ).toBeTruthy();
  expect(screen.queryByRole("log")).toBeNull();
});
