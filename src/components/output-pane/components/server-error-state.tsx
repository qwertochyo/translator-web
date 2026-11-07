import { RefreshCwIcon, ServerCrashIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

import { CenteredState } from "./centered-state";

interface ServerErrorStateProps {
  details: string | undefined;
  onRetry: () => void;
}

export const ServerErrorState = ({
  details,
  onRetry,
}: ServerErrorStateProps) => (
  <CenteredState
    icon={ServerCrashIcon}
    tone="destructive"
    title="Ошибка на сервере"
    description="Сервер не смог обработать запрос. С вашим кодом всё в порядке — попробуйте ещё раз через пару секунд."
  >
    <Button variant="outline" className="mt-2" onClick={onRetry}>
      <RefreshCwIcon />
      Повторить
    </Button>
    {details && (
      <span className="mt-1 font-mono text-xs text-muted-foreground">
        {details}
      </span>
    )}
  </CenteredState>
);
