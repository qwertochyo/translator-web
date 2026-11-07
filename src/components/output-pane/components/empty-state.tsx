import { ArrowRightIcon, FileCodeIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

import { CenteredState } from "./centered-state";
import { ShortcutHint } from "./shortcut-hint";

interface EmptyStateProps {
  onOpenHelp: () => void;
}

export const EmptyState = ({ onOpenHelp }: EmptyStateProps) => (
  <CenteredState
    icon={FileCodeIcon}
    title="Здесь появится код на C"
    description="Вставьте программу слева или выберите пример, затем нажмите «Транслировать»."
    className="max-w-90"
  >
    <div className="mt-1 flex items-center gap-1.5 text-[13px] text-muted-foreground">
      <ShortcutHint />
    </div>
    <Button
      variant="ghost"
      size="sm"
      onClick={onOpenHelp}
      className="mt-2 text-sky-700 dark:text-sky-300"
    >
      Что поддерживает транслятор
      <ArrowRightIcon />
    </Button>
  </CenteredState>
);
