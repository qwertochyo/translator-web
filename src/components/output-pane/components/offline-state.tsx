import { CopyIcon, RefreshCwIcon, WifiOffIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SERVER_ADDRESS, START_SERVER_COMMAND } from "@/constants";

import { CenteredState } from "./centered-state";

interface OfflineStateProps {
  onCopyCommand: () => void;
  onRetry: () => void;
}

export const OfflineState = ({ onCopyCommand, onRetry }: OfflineStateProps) => (
  <CenteredState
    icon={WifiOffIcon}
    tone="destructive"
    title="Сервер не отвечает"
    description={`Не удалось подключиться к ${SERVER_ADDRESS}. Код в редакторе на месте — запустите сервер и повторите попытку.`}
  >
    <div className="mt-1 flex items-center gap-2.5 rounded-lg border bg-panel-header py-1 pr-1 pl-3 font-mono text-[13px]">
      <span aria-hidden="true" className="text-faint">
        $
      </span>
      <code>{START_SERVER_COMMAND}</code>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Скопировать команду"
        className="size-7 text-muted-foreground"
        onClick={onCopyCommand}
      >
        <CopyIcon className="size-3.5" />
      </Button>
    </div>
    <Button variant="outline" className="mt-2" onClick={onRetry}>
      <RefreshCwIcon />
      Повторить
    </Button>
  </CenteredState>
);
