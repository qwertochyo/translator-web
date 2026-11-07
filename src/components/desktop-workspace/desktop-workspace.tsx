import type { ReactNode } from "react";

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

interface DesktopWorkspaceProps {
  source: ReactNode;
  output: ReactNode;
}

export const DesktopWorkspace = ({ source, output }: DesktopWorkspaceProps) => (
  <ResizablePanelGroup>
    <ResizablePanel defaultSize="50%" minSize="25%">
      {source}
    </ResizablePanel>
    <ResizableHandle
      withHandle
      className="w-3 bg-transparent [&>div]:h-10 [&>div]:w-1.5 [&>div]:rounded-md [&>div]:border [&>div]:border-input"
    />
    <ResizablePanel defaultSize="50%" minSize="25%">
      {output}
    </ResizablePanel>
  </ResizablePanelGroup>
);
