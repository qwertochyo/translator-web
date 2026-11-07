import { DesktopWorkspace } from "@/components/desktop-workspace";
import { Header } from "@/components/header";
import { HelpSheet } from "@/components/help-sheet";
import { MobileWorkspace } from "@/components/mobile-workspace";
import { OutputPane } from "@/components/output-pane";
import { SourcePane } from "@/components/source-pane";
import { StatusBar } from "@/components/status-bar";
import { Toaster } from "@/components/toaster";
import { Toolbar } from "@/components/toolbar";
import { useApp } from "@/hooks/use-app";

export const App = () => {
  const { state, functions, features } = useApp();

  const sourcePane = (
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
  );

  const outputPane = (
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
  );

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
        {state.isMobile && (
          <MobileWorkspace
            tab={state.mobileTab}
            status={state.outputStatus}
            source={sourcePane}
            output={outputPane}
            onTabChange={functions.handleMobileTabChange}
          />
        )}
        {!state.isMobile && (
          <DesktopWorkspace source={sourcePane} output={outputPane} />
        )}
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
