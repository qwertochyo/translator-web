import { lazy, Suspense } from "react";
import { CopyIcon, DownloadIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { OutputStatus } from "@/constants";

import { EmptyState } from "./components/empty-state";
import { LoadingState } from "./components/loading-state";

const CodeEditor = lazy(() =>
  import("@/components/code-editor").then((module) => ({
    default: module.CodeEditor,
  })),
);

interface OutputPaneProps {
  status: OutputStatus;
  output: string | undefined;
}

export const OutputPane = ({ status, output }: OutputPaneProps) => (
  <section
    aria-label="Результат на C"
    className="flex h-full flex-col overflow-hidden rounded-xl border bg-card"
  >
    <div className="flex h-11 shrink-0 items-center justify-between gap-3 border-b border-panel-border bg-panel-header pr-2 pl-3.5">
      <div className="flex items-center gap-2.5">
        <span className="rounded-sm border bg-muted px-1.5 py-0.5 font-mono leading-4 font-semibold">
          C99
        </span>
        <span className="font-mono text-soft">main.c</span>
      </div>
      <div className="flex items-center gap-1">
        <Button variant="outline" size="sm" disabled>
          <CopyIcon />
          Копировать
        </Button>
        <Button variant="ghost" size="sm" className="text-soft" disabled>
          <DownloadIcon />
          Скачать .c
        </Button>
      </div>
    </div>
    <div className="min-h-0 flex-1">
      {status === OutputStatus.IDLE && <EmptyState />}
      {status === OutputStatus.LOADING && <LoadingState />}
      {status === OutputStatus.SUCCESS && output !== undefined && (
        <Suspense>
          <CodeEditor language="c" value={output} readOnly />
        </Suspense>
      )}
    </div>
  </section>
);
