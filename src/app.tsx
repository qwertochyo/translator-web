import { Header } from "@/components/header";
import { HelpSheet } from "@/components/help-sheet";
import { OutputPane } from "@/components/output-pane";
import { SourcePane } from "@/components/source-pane";
import { Toolbar } from "@/components/toolbar";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { StatusBar } from "@/components/status-bar";
import { Toaster } from "@/components/toaster";
import { useApp } from "@/hooks/use-app";

export const App = () => {
  const { state, functions, features } = useApp();

  return (
    <div className="flex h-dvh flex-col text-sm">
      <Header onOpenHelp={features.help.open} />
      <Toolbar
        code={state.code}
        requestSize={state.requestSize}
        status={state.outputStatus}
        durationMs={state.durationMs}
        errorLine={state.errorPosition?.line}
        onCodeChange={functions.handleCodeChange}
        onTranslate={functions.handleTranslate}
        onOpenHelp={features.help.open}
      />
      <main className="min-h-0 flex-1 px-4 pb-4">
        <ResizablePanelGroup>
          <ResizablePanel defaultSize="50%" minSize="25%">
            <SourcePane
              code={state.code}
              requestSize={state.requestSize}
              isTooLarge={state.isTooLarge}
              errorMarker={state.errorMarker}
              onEditorMount={functions.handleSourceEditorMount}
              onCodeChange={functions.handleCodeChange}
              onCursorChange={functions.handleCursorChange}
              onTranslate={functions.handleTranslate}
            />
          </ResizablePanel>
          <ResizableHandle
            withHandle
            className="w-3 bg-transparent [&>div]:h-10 [&>div]:w-1.5 [&>div]:rounded-md [&>div]:border [&>div]:border-input"
          />
          <ResizablePanel defaultSize="50%" minSize="25%">
            <OutputPane
              requestSize={state.requestSize}
              status={state.outputStatus}
              output={state.output}
              errorMessage={state.errorMessage}
              errorLine={state.errorPosition?.line}
              errorDetails={state.errorDetails}
              onGoToError={functions.handleGoToError}
              onRetry={functions.handleTranslate}
              onOpenHelp={features.help.open}
            />
          </ResizablePanel>
        </ResizablePanelGroup>
      </main>
      <StatusBar line={state.cursor.line} column={state.cursor.column} />
      <HelpSheet
        open={features.help.opened}
        onOpenChange={features.help.setOpened}
      />
      <Toaster />
    </div>
  );
};
