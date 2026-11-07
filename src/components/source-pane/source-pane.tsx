import type { editor } from "monaco-editor";

import { CircleAlertIcon, TriangleAlertIcon } from "lucide-react";
import { lazy, Suspense } from "react";

import type { CursorPosition, EditorMarker } from "@/constants";

import { cn } from "@/utils/cn";

import { useSourcePane } from "./hooks/use-source-pane";

const CodeEditor = lazy(() =>
  import("@/components/code-editor").then((module) => ({
    default: module.CodeEditor,
  })),
);

interface SourcePaneProps {
  code: string;
  requestSize: number;
  isTooLarge: boolean;
  errorMarker: EditorMarker | null;
  onCodeChange: (value: string) => void;
  onCursorChange: (position: CursorPosition) => void;
  onTranslate: () => void;
  onEditorMount: (editor: editor.IStandaloneCodeEditor) => void;
}

export const SourcePane = ({
  code,
  requestSize,
  isTooLarge,
  errorMarker,
  onCodeChange,
  onCursorChange,
  onTranslate,
  onEditorMount,
}: SourcePaneProps) => {
  const { state } = useSourcePane({ requestSize });

  return (
    <section
      aria-label="Код на C++"
      className="flex h-full flex-col overflow-hidden rounded-xl border bg-card"
    >
      <div className="flex h-11 shrink-0 items-center justify-between gap-3 border-b border-panel-border bg-panel-header px-3.5">
        <div className="flex items-center gap-2.5">
          <span className="rounded-sm border border-sky-600/25 bg-sky-600/8 px-1.5 py-0.5 font-mono leading-4 font-semibold text-sky-700 dark:border-sky-400/30 dark:bg-sky-400/10 dark:text-sky-300">
            C++
          </span>
          <span className="font-mono text-soft">main.cpp</span>
        </div>
        <div className="flex items-center gap-3.5">
          {errorMarker && (
            <span className="flex items-center gap-1.5 text-xs text-destructive">
              <CircleAlertIcon aria-hidden="true" className="size-3.5" />1
              ошибка
            </span>
          )}
          <span
            className={cn(
              "flex items-center gap-1.5 font-mono text-xs text-muted-foreground",
              isTooLarge && "font-semibold text-warning",
            )}
          >
            {isTooLarge && (
              <TriangleAlertIcon aria-hidden="true" className="size-3.5" />
            )}
            {state.sizeLabel}
          </span>
        </div>
      </div>
      <div className="min-h-0 flex-1">
        <Suspense>
          <CodeEditor
            language="cpp"
            value={code}
            onChange={onCodeChange}
            onCursorChange={onCursorChange}
            onSubmit={onTranslate}
            marker={errorMarker}
            onEditorMount={onEditorMount}
          />
        </Suspense>
      </div>
    </section>
  );
};
