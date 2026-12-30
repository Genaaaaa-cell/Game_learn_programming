import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { App } from "../src/app/App";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/orbitron/900.css";
import "../src/styles/site.css";

// A real browser layout for our React components, independent of dev servers.
let root: Root;
const host = document.createElement("div");
afterEach(() => {
  root?.unmount();
  host.remove();
});
const button = (name: string) =>
  page.getByRole("button", { name, exact: true });
const run = () => button("Chạy chuỗi mẫu").click();
const reset = () => button("Đặt lại").click();
const select = (name: string, value: string) =>
  page.getByRole("combobox", { name }).selectOptions(value);
const pose = () =>
  host.querySelector(".robot-piece")?.getAttribute("aria-label");
const log = () => host.querySelector("[role=log]")?.textContent;
function layout(rows: number) {
  expect(host.querySelectorAll(".tile")).toHaveLength(6 * rows);
  for (const sel of [
    ".mission h2",
    ".board",
    ".sample-controls",
    ".sample-inputs .primary",
    ".actions button:last-child",
    ".python-editor",
    ".output",
  ]) {
    const element = host.querySelector<HTMLElement>(sel)!;
    const rect = element.getBoundingClientRect();
    expect(rect.width, sel).toBeGreaterThan(30);
    expect(rect.height, sel).toBeGreaterThan(20);
    expect(rect.left, sel).toBeGreaterThanOrEqual(0);
    expect(rect.top, sel).toBeGreaterThanOrEqual(0);
    expect(rect.right, sel).toBeLessThanOrEqual(innerWidth + 1);
    expect(rect.bottom, sel).toBeLessThanOrEqual(innerHeight + 1);
  }
  const board = host.querySelector(".board")!.getBoundingClientRect();
  const bay = host.querySelector(".bay")!.getBoundingClientRect();
  expect(board.top).toBeGreaterThan(bay.top);
  expect(board.bottom).toBeLessThan(bay.bottom);
  for (const panel of host.querySelectorAll(".panel")) {
    expect(panel.scrollWidth).toBeLessThanOrEqual(panel.clientWidth + 1);
    expect(panel.scrollHeight).toBeLessThanOrEqual(panel.clientHeight + 1);
  }
}

test.each([
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
])(
  "S1 · %i × %i · hai bản đồ, 30 dòng, va chạm và hủy",
  async (width, height) => {
    await page.viewport(width, height);
    const brands = (
      navigator as Navigator & {
        userAgentData?: { brands: { brand: string; version: string }[] };
      }
    ).userAgentData?.brands;
    console.info(
      "S1 runtime",
      width,
      height,
      brands?.map((item) => item.brand + " " + item.version).join(", ") ??
        navigator.userAgent,
    );
    expect([innerWidth, innerHeight]).toEqual([width, height]);
    document.body.append(host);
    root = createRoot(host);
    root.render(
      <MemoryRouter initialEntries={["/play"]}>
        <App />
      </MemoryRouter>,
    );
    await expect.element(button("Chạy chuỗi mẫu")).toBeVisible();
    await document.fonts.ready;
    layout(3);
    const editor = page.getByRole("textbox", {
      name: "Trình soạn thảo Python",
    });
    await editor.click();
    await userEvent.keyboard(
      "{Control>}a{/Control}move(7)" + "{Enter}#".repeat(29),
    );
    await userEvent.keyboard("{Control>}{Enter}{/Control}");
    const text = host.querySelector(".output pre")!.textContent!;
    expect(text.split("\n")).toHaveLength(31);
    expect(text).toContain("move(7)");
    expect(text).toContain("#1 ·");
    const terminal = host.querySelector<HTMLElement>(".output")!;
    expect(terminal.scrollHeight).toBeGreaterThan(terminal.clientHeight);
    terminal.scrollTop = terminal.scrollHeight;
    expect(terminal.scrollTop).toBeGreaterThan(0);
    layout(3);
    expect(pose()).toContain("(2,2)");
    await run();
    await expect
      .poll(pose, { timeout: 6000 })
      .toBe("Robot tại (5,2), nhìn sang phải");
    expect(log()).toContain("3/3");
    await reset();
    await select("Bản đồ", "corner");
    await select("Chuỗi mẫu", "2");
    layout(4);
    await run();
    await expect.element(button("Chạy chuỗi mẫu")).toBeDisabled();
    await expect
      .poll(pose, { timeout: 6500 })
      .toBe("Robot tại (5,4), nhìn xuống");
    expect(log()).toContain("3/99 ô thì gặp tường");
    expect(log()).toContain("Dòng 3");
    layout(4);
    await reset();
    await run();
    await expect.poll(pose, { interval: 20, timeout: 3000 }).toContain("(3,2)");
    await reset();
    await button("Rẽ phải").click();
    await expect.poll(pose).toBe("Robot tại (2,2), nhìn xuống");
    await button("Xem lại hành trình").click();
    await expect
      .element(page.getByText("Lượt #3 · Góc rẽ · Đã hủy"))
      .toBeVisible();
    await userEvent.keyboard("{Escape}");
    await page.getByRole("button", { name: /Xem trước code/ }).click();
    expect(host.querySelector(".output pre")?.textContent).toContain("move(7)");
    expect(pose()).toBe("Robot tại (2,2), nhìn xuống");
    layout(4);
    await reset();
    await select("Chuỗi mẫu", "1");
    await button("Cài đặt").click();
    const reduced = page.getByRole("checkbox", { name: "Giảm chuyển động" });
    if (!(reduced.element() as HTMLInputElement).checked) await reduced.click();
    await button("Xong").click();
    await run();
    await expect
      .poll(pose, { timeout: 5000 })
      .toBe("Robot tại (5,4), nhìn xuống");
    expect(log()).toContain("3/3");
    expect(log()).not.toContain("gặp tường");
    await reset();
    await button("Đi").click();
    await expect.poll(pose).toBe("Robot tại (3,2), nhìn sang phải");
    const steps = page.getByRole("textbox", { name: "Số bước" });
    await steps.fill("-1");
    await button("Đi").click();
    await expect.poll(pose).toBe("Robot tại (2,2), nhìn sang phải");
    expect(log()).toContain("lùi 1/1");
  },
);
