import { useState } from "react";

import { Header } from "@/components/header";
import { OutputPane } from "@/components/output-pane";
import { SourcePane } from "@/components/source-pane";
import { Toolbar } from "@/components/toolbar";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { StatusBar } from "@/components/status-bar";

export const App = () => {
  const [code, setCode] = useState("");

  return (
    <div className="flex h-dvh flex-col text-sm">
      <Header />
      <Toolbar
        code={code}
        onCodeChange={setCode}
        onTranslate={() => console.log(code)}
      />
      <main className="min-h-0 flex-1 px-4 pb-4">
        <ResizablePanelGroup>
          <ResizablePanel defaultSize="50%" minSize="25%">
            <SourcePane code={code} onCodeChange={setCode} />
          </ResizablePanel>
          <ResizableHandle
            withHandle
            className="w-3 bg-transparent [&>div]:h-10 [&>div]:w-1.5 [&>div]:rounded-md [&>div]:border [&>div]:border-input"
          />
          <ResizablePanel defaultSize="50%" minSize="25%">
            <OutputPane />
          </ResizablePanel>
        </ResizablePanelGroup>
      </main>
      <StatusBar line={1} column={1} />
    </div>
  );
};
