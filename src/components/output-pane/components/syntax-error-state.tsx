import { BookOpenIcon, CircleAlertIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

import { ShortcutHint } from "./shortcut-hint";

interface SyntaxErrorStateProps {
  message: string;
  line: number | undefined;
  onGoToLine: () => void;
  onOpenHelp: () => void;
}

export const SyntaxErrorState = ({
  message,
  line,
  onGoToLine,
  onOpenHelp,
}: SyntaxErrorStateProps) => {
  return (
    <div className="flex flex-col gap-4 p-5">
      <div
        role="alert"
        className="flex gap-3 rounded-[10px] border border-destructive/35 bg-destructive/7 px-4 py-3.5"
      >
        <CircleAlertIcon
          aria-hidden="true"
          className="mt-0.5 size-4.5 shrink-0 text-destructive"
        />
        <div className="flex min-w-0 flex-col gap-1.5">
          <span className="font-semibold">Ошибка в коде C++</span>
          <span className="font-mono text-[13px] leading-5 text-destructive">
            {message}
          </span>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {line !== undefined && (
              <Button variant="outline" size="sm" onClick={onGoToLine}>
                Перейти к строке {line}
              </Button>
            )}

            <Button
              variant="ghost"
              size="sm"
              onClick={onOpenHelp}
              className="text-soft"
            >
              <BookOpenIcon />
              Что поддерживается
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-1.5 text-[13px] text-muted-foreground">
        <span>Исправьте код и запустите снова:</span>
        <ShortcutHint />
      </div>
    </div>
  );
};
