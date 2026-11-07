import {
  ArrowRightIcon,
  BookOpenIcon,
  ChevronDownIcon,
  FileCodeIcon,
  LoaderCircleIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Kbd } from "@/components/ui/kbd";
import { OutputStatus } from "@/constants";
import { EXAMPLES } from "@/examples";

import { TranslationStatus } from "./components/translation-status";
import { useToolbar } from "./hooks/use-toolbar";

interface ToolbarProps {
  code: string;
  requestSize: number;
  status: OutputStatus;
  durationMs: number | undefined;
  errorLine: number | undefined;
  onCodeChange: (code: string) => void;
  onTranslate: () => void;
  onOpenHelp: () => void;
}

export const Toolbar = ({
  code,
  requestSize,
  status,
  durationMs,
  errorLine,
  onCodeChange,
  onTranslate,
  onOpenHelp,
}: ToolbarProps) => {
  const { state, functions } = useToolbar({ code, onCodeChange });
  const isTranslating = status === OutputStatus.LOADING;
  const isTooLarge = status === OutputStatus.TOO_LARGE;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
      <div className="flex flex-wrap items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="outline"
                className="w-65 justify-between gap-3 pr-2.5 pl-3"
              />
            }
          >
            <span className="flex items-center gap-2">
              <FileCodeIcon className="text-muted-foreground" />
              {state.exampleLabel}
            </span>
            <ChevronDownIcon className="text-muted-foreground" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-80">
            <DropdownMenuGroup>
              <DropdownMenuLabel>
                Примеры на поддерживаемом C++
              </DropdownMenuLabel>
              {EXAMPLES.map((example) => (
                <DropdownMenuItem
                  key={example.id}
                  className="flex-col items-start gap-0.5 px-2.5 py-2"
                  onClick={() => functions.handleExampleSelect(example)}
                >
                  <span className="font-medium">{example.title}</span>
                  <span className="text-xs text-muted-foreground">
                    {example.description}
                  </span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={onOpenHelp}
              className="px-2.5 py-2 text-soft"
            >
              <BookOpenIcon />
              Что поддерживает транслятор
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button
          variant="ghost"
          className="px-3 text-soft"
          disabled={state.isEmpty}
          onClick={functions.handleClear}
        >
          Очистить
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <TranslationStatus
          requestSize={requestSize}
          status={status}
          durationMs={durationMs}
          errorLine={errorLine}
        />
        <Button
          size="lg"
          className="gap-2.5 pr-2 pl-4 font-semibold"
          disabled={state.isEmpty || isTranslating || isTooLarge}
          aria-busy={isTranslating}
          onClick={onTranslate}
        >
          {isTranslating && (
            <>
              <LoaderCircleIcon className="motion-safe:animate-spin" />
              Транслируем…
            </>
          )}
          {!isTranslating && (
            <>
              Транслировать
              <ArrowRightIcon />
              <Kbd className="bg-primary-foreground/10 font-mono text-[11px] text-primary-foreground/70">
                Ctrl ↵
              </Kbd>
            </>
          )}
        </Button>
      </div>
    </div>
  );
};
