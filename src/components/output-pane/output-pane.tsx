import { lazy, Suspense } from "react";
import { CheckIcon, CopyIcon, DownloadIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { OutputStatus } from "@/constants";
import { cn } from "@/utils/cn";

import { EmptyState } from "./components/empty-state";
import { LoadingState } from "./components/loading-state";
import { OfflineState } from "./components/offline-state";
import { ServerErrorState } from "./components/server-error-state";
import { SyntaxErrorState } from "./components/syntax-error-state";
import { TooLargeState } from "./components/too-large-state";
import { useOutputPane } from "./hooks/use-output-pane";

const CodeEditor = lazy(() =>
  import("@/components/code-editor").then((module) => ({
    default: module.CodeEditor,
  })),
);

interface OutputPaneProps {
  requestSize: number;
  status: OutputStatus;
  output: string | undefined;
  errorMessage: string | undefined;
  errorLine: number | undefined;
  errorDetails: string | undefined;
  onGoToError: () => void;
  onRetry: () => void;
  onOpenHelp: () => void;
}

export const OutputPane = ({
  requestSize,
  status,
  output,
  errorMessage,
  errorLine,
  errorDetails,
  onGoToError,
  onRetry,
  onOpenHelp,
}: OutputPaneProps) => {
  const { state, functions } = useOutputPane({ output });

  return (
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
          <Button
            variant="outline"
            size="sm"
            className={cn(
              state.isCopied &&
                "border-success/35 bg-success/8 text-success hover:bg-success/8 hover:text-success",
            )}
            disabled={!state.hasOutput}
            onClick={functions.handleCopy}
          >
            {state.isCopied && (
              <>
                <CheckIcon />
                Скопировано
              </>
            )}
            {!state.isCopied && (
              <>
                <CopyIcon />
                Копировать
              </>
            )}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-soft"
            disabled={!state.hasOutput}
            onClick={functions.handleDownload}
          >
            <DownloadIcon />
            Скачать .c
          </Button>
        </div>
      </div>
      <div className="min-h-0 flex-1">
        {status === OutputStatus.IDLE && <EmptyState onOpenHelp={onOpenHelp} />}
        {status === OutputStatus.LOADING && <LoadingState />}
        {status === OutputStatus.SYNTAX_ERROR && errorMessage && (
          <SyntaxErrorState
            message={errorMessage}
            line={errorLine}
            onGoToLine={onGoToError}
            onOpenHelp={onOpenHelp}
          />
        )}
        {status === OutputStatus.OFFLINE && (
          <OfflineState
            onCopyCommand={functions.handleCopyCommand}
            onRetry={onRetry}
          />
        )}
        {status === OutputStatus.SERVER_ERROR && (
          <ServerErrorState details={errorDetails} onRetry={onRetry} />
        )}
        {status === OutputStatus.TOO_LARGE && (
          <TooLargeState size={requestSize} />
        )}
        {status === OutputStatus.SUCCESS && output !== undefined && (
          <Suspense>
            <CodeEditor language="c" value={output} readOnly />
          </Suspense>
        )}
      </div>
    </section>
  );
};
