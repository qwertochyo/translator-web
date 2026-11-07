import type { ReactNode } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MobileTab, OutputStatus } from "@/constants";

const TAB_TRIGGER_CLASS_NAME =
  "font-mono data-active:font-semibold dark:data-active:border-transparent dark:data-active:bg-secondary";

interface MobileWorkspaceProps {
  tab: MobileTab;
  status: OutputStatus;
  source: ReactNode;
  output: ReactNode;
  onTabChange: (tab: MobileTab) => void;
}

export const MobileWorkspace = ({
  tab,
  status,
  source,
  output,
  onTabChange,
}: MobileWorkspaceProps) => (
  <Tabs value={tab} onValueChange={onTabChange} className="h-full gap-3">
    <TabsList className="w-full gap-1 rounded-[10px] border bg-panel-header p-1 group-data-horizontal/tabs:h-12">
      <TabsTrigger value={MobileTab.SOURCE} className={TAB_TRIGGER_CLASS_NAME}>
        C++
      </TabsTrigger>
      <TabsTrigger value={MobileTab.OUTPUT} className={TAB_TRIGGER_CLASS_NAME}>
        C
        {status === OutputStatus.SUCCESS && (
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-success"
          />
        )}
      </TabsTrigger>
    </TabsList>
    <TabsContent value={MobileTab.SOURCE} keepMounted className="min-h-0">
      {source}
    </TabsContent>
    <TabsContent value={MobileTab.OUTPUT} keepMounted className="min-h-0">
      {output}
    </TabsContent>
  </Tabs>
);
