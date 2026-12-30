import { useLayoutEffect, useRef } from "react";
import { basicSetup } from "codemirror";
import { python } from "@codemirror/lang-python";
import {
  HighlightStyle,
  indentUnit,
  syntaxHighlighting,
} from "@codemirror/language";
import { Compartment, EditorState, Prec, Transaction } from "@codemirror/state";
import { oneDark } from "@codemirror/theme-one-dark";
import { Decoration, EditorView } from "@codemirror/view";
import { tags } from "@lezer/highlight";
import "./editor.css";

type Highlight = { line: number; kind: "error" | "running" };

type PythonEditorProps = {
  code: string;
  onChange: (code: string) => void;
  onRun: (code: string) => void;
  highlight?: Highlight;
  disabled?: boolean;
};

const access = new Compartment();
const marker = new Compartment();
const colors = HighlightStyle.define([
  {
    tag: [tags.function(tags.variableName), tags.function(tags.propertyName)],
    class: "python-function",
  },
  { tag: tags.number, class: "python-number" },
  { tag: tags.comment, class: "python-comment" },
]);

function editMode(disabled: boolean) {
  return [EditorState.readOnly.of(disabled), EditorView.editable.of(!disabled)];
}

function lineMarker(highlight?: Highlight) {
  if (!highlight) return [];
  const { line, kind } = highlight;
  const mark = Decoration.line({ class: `python-line-${kind}` });
  return EditorView.decorations.compute(["doc"], ({ doc }) => {
    if (!Number.isInteger(line) || line < 1 || line > doc.lines)
      return Decoration.none;
    return Decoration.set([mark.range(doc.line(line).from)]);
  });
}

export function PythonEditor({
  code,
  onChange,
  onRun,
  highlight,
  disabled = false,
}: PythonEditorProps) {
  const host = useRef<HTMLDivElement>(null);
  const editor = useRef<EditorView | null>(null);
  const callbacks = useRef({ onChange, onRun });
  const initialCode = useRef(code);

  useLayoutEffect(() => {
    callbacks.current = { onChange, onRun };
  }, [onChange, onRun]);

  useLayoutEffect(() => {
    if (!host.current) return;
    const view = new EditorView({
      parent: host.current,
      doc: initialCode.current,
      extensions: [
        basicSetup,
        python(),
        indentUnit.of("    "),
        oneDark,
        syntaxHighlighting(colors),
        access.of([]),
        marker.of([]),
        EditorView.contentAttributes.of({
          "aria-label": "Trình soạn thảo Python",
          "aria-keyshortcuts": "Control+Enter Meta+Enter",
          spellcheck: "false",
        }),
        // Leave Tab to the browser so keyboard users can reach the Run button.
        Prec.highest(
          EditorView.domEventHandlers({
            keydown(event, view) {
              if (
                event.key !== "Enter" ||
                !(event.ctrlKey || event.metaKey) ||
                event.isComposing
              )
                return false;
              event.preventDefault();
              if (!event.repeat && !view.state.readOnly)
                callbacks.current.onRun(view.state.doc.toString());
              return true;
            },
          }),
        ),
        EditorView.updateListener.of((update) => {
          if (
            update.docChanged &&
            !update.transactions.some((tr) => tr.annotation(Transaction.remote))
          ) {
            callbacks.current.onChange(update.state.doc.toString());
          }
        }),
      ],
    });
    editor.current = view;
    return () => {
      editor.current = null;
      view.destroy();
    };
  }, []);

  useLayoutEffect(() => {
    const view = editor.current;
    if (!view || view.state.doc.toString() === code) return;
    view.dispatch({
      changes: { from: 0, to: view.state.doc.length, insert: code },
      annotations: [
        Transaction.remote.of(true),
        Transaction.addToHistory.of(false),
      ],
    });
  }, [code]);

  useLayoutEffect(() => {
    editor.current?.dispatch({
      effects: access.reconfigure(editMode(disabled)),
    });
  }, [disabled]);

  const line = highlight?.line;
  const kind = highlight?.kind;
  useLayoutEffect(() => {
    const view = editor.current;
    if (!view) return;
    const effects = [
      marker.reconfigure(
        lineMarker(line !== undefined && kind ? { line, kind } : undefined),
      ),
    ];
    if (
      line &&
      Number.isInteger(line) &&
      line > 0 &&
      line <= view.state.doc.lines
    ) {
      effects.push(EditorView.scrollIntoView(view.state.doc.line(line).from));
    }
    view.dispatch({ effects });
  }, [line, kind]);

  return <div className="python-editor" ref={host} />;
}
