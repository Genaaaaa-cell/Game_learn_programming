// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PythonEditor } from "../src/features/editor/PythonEditor";

// jsdom has no layout engine; CodeMirror measures Range objects on animation frames.
Object.defineProperties(Range.prototype, {
  getClientRects: { configurable: true, value: () => [] },
  getBoundingClientRect: { configurable: true, value: () => new DOMRect() },
});

afterEach(cleanup);

function setup(code = "") {
  const props = { code, onChange: vi.fn(), onRun: vi.fn() };
  const result = render(<PythonEditor {...props} />);
  const input = screen.getByRole("textbox", { name: /Python/ });
  return { ...result, props, input };
}

describe("PythonEditor", () => {
  it("runs the current buffer once without inserting a newline, even on key repeat", async () => {
    const user = userEvent.setup();
    const { input, props } = setup();
    input.focus();
    await user.paste("move(2)\nturn_left()");
    await user.keyboard("{Control>}{Enter}{/Control}");
    fireEvent.keyDown(input, { key: "Enter", ctrlKey: true, repeat: true });
    expect(props.onRun).toHaveBeenCalledTimes(1);
    expect(props.onRun).toHaveBeenCalledWith("move(2)\nturn_left()");
    await user.keyboard("{Control>}{Enter}{/Control}");
    expect(props.onRun).toHaveBeenCalledTimes(2);
    expect(props.onChange.mock.calls).toEqual([["move(2)\nturn_left()"]]);
  });

  it("supports undo and redo via the keyboard", async () => {
    const user = userEvent.setup();
    const { input, props } = setup();
    input.focus();
    await user.paste("move(3)");
    await user.keyboard("{Control>}z{/Control}");
    expect(props.onChange).toHaveBeenLastCalledWith("");
    await user.keyboard("{Control>}y{/Control}");
    expect(props.onChange).toHaveBeenLastCalledWith("move(3)");
  });

  it("updates external code and marks only the requested one-based source line", () => {
    const { container, rerender, props } = setup("move(1)");
    const next = { ...props, code: "turn_left()\nmove(2)" };
    rerender(
      <PythonEditor {...next} highlight={{ line: 2, kind: "running" }} />,
    );
    expect(container.querySelector(".python-line-running")?.textContent).toBe(
      "move(2)",
    );
    expect(container.querySelector(".python-function")?.textContent).toBe(
      "turn_left",
    );
    expect(container.querySelector(".python-number")?.textContent).toBe("2");
    rerender(<PythonEditor {...next} highlight={{ line: 1, kind: "error" }} />);
    expect(container.querySelector(".python-line-error")?.textContent).toBe(
      "turn_left()",
    );
    expect(container.querySelector(".python-line-running")).toBeNull();
    rerender(<PythonEditor {...next} highlight={{ line: 3, kind: "error" }} />);
    expect(container.querySelector(".python-line-error")).toBeNull();
    expect(props.onChange).not.toHaveBeenCalled();
  });

  it("allows Tab to leave the editor", async () => {
    const user = userEvent.setup();
    const { input } = setup();
    render(<button>Run</button>);
    input.focus();
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Run" }),
    );
  });

  it("disables editing and running without replacing the editor", () => {
    const { input, props, rerender } = setup("move(3)");
    rerender(<PythonEditor {...props} disabled />);
    expect(input.getAttribute("contenteditable")).toBe("false");
    fireEvent.keyDown(input, { key: "Enter", ctrlKey: true });
    expect(props.onRun).not.toHaveBeenCalled();
    const onRun = vi.fn();
    rerender(<PythonEditor {...props} onRun={onRun} />);
    fireEvent.keyDown(input, { key: "Enter", ctrlKey: true });
    expect(onRun).toHaveBeenCalledWith("move(3)");
  });
});
