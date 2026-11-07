import { InfoIcon, XIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { MAX_BODY_BYTES } from "@/constants";
import { formatBytes } from "@/utils/format-bytes";

import { CodeToken } from "./components/code-token";
import { HelpSection } from "./components/help-section";

const TYPES = ["int", "float", "double", "char", "bool", "string"];
const OPERATORS = [
  "+ - * / %",
  "== != < > <= >=",
  "&& || !",
  "= += -= *= /= %=",
];
const CONTROL_FLOW = ["if", "else", "while", "for", "break", "continue"];
const INPUT_OUTPUT = ["cin >>", "cout <<", "endl"];

interface HelpSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const HelpSheet = ({ open, onOpenChange }: HelpSheetProps) => (
  <Sheet open={open} onOpenChange={onOpenChange}>
    <SheetContent
      showCloseButton={false}
      className="gap-0 overflow-y-auto bg-background data-[side=right]:w-full data-[side=right]:sm:max-w-115"
    >
      <div className="flex items-start justify-between gap-4 pt-6 pr-5 pb-3 pl-6">
        <SheetHeader className="gap-1.5 p-0">
          <SheetTitle className="text-lg leading-6.5 font-semibold">
            Что умеет транслятор
          </SheetTitle>
          <SheetDescription className="leading-5.5 text-pretty">
            Поддерживается подмножество C++. На всё остальное сервер ответит
            ошибкой с номером строки и столбца.
          </SheetDescription>
        </SheetHeader>
        <SheetClose
          render={
            <Button
              variant="ghost"
              size="icon"
              aria-label="Закрыть справку"
              className="shrink-0 text-muted-foreground"
            />
          }
        >
          <XIcon className="size-4.5" />
        </SheetClose>
      </div>

      <div className="flex flex-col gap-5 px-6 pt-3 pb-6 text-[13.5px] leading-5.25 text-muted-foreground">
        <HelpSection title="Типы">
          <div className="flex flex-wrap gap-1.5">
            {TYPES.map((type) => (
              <CodeToken key={type} tone="type">
                {type}
              </CodeToken>
            ))}
          </div>
          <p>
            Массивы, в том числе с инициализацией{" "}
            <CodeToken variant="inline">{"{1, 2, 3}"}</CodeToken>
          </p>
        </HelpSection>

        <HelpSection title="Переменные">
          <p>Глобальные и локальные, несколько переменных в одном объявлении.</p>
        </HelpSection>

        <HelpSection title="Операторы">
          <div className="flex flex-wrap gap-1.5">
            {OPERATORS.map((operator) => (
              <CodeToken key={operator}>{operator}</CodeToken>
            ))}
          </div>
          <p>
            <CodeToken variant="inline">++</CodeToken> и{" "}
            <CodeToken variant="inline">--</CodeToken> — только отдельной
            инструкцией.
          </p>
        </HelpSection>

        <HelpSection title="Управление">
          <div className="flex flex-wrap gap-1.5">
            {CONTROL_FLOW.map((keyword) => (
              <CodeToken key={keyword} tone="keyword">
                {keyword}
              </CodeToken>
            ))}
          </div>
        </HelpSection>

        <HelpSection title="Функции">
          <p>
            Параметры, в том числе массивы и строки, прототипы, рекурсия,{" "}
            <CodeToken variant="inline">void</CodeToken>.
          </p>
        </HelpSection>

        <HelpSection title="Ввод и вывод">
          <div className="flex flex-wrap gap-1.5">
            {INPUT_OUTPUT.map((item) => (
              <CodeToken key={item}>{item}</CodeToken>
            ))}
          </div>
        </HelpSection>

        <HelpSection title="Строки">
          <div className="flex flex-wrap gap-1.5">
            <CodeToken>= + +=</CodeToken>
            <CodeToken>сравнения</CodeToken>
            <CodeToken tone="function">length()</CodeToken>
            <CodeToken tone="function">size()</CodeToken>
            <CodeToken>s[i]</CodeToken>
          </div>
        </HelpSection>

        <HelpSection title="Заголовки">
          <p className="text-pretty">
            <CodeToken variant="inline" tone="directive">
              #include
            </CodeToken>{" "}
            и <CodeToken variant="inline">using namespace std</CodeToken> можно
            оставить — нужные заголовки C транслятор подключит сам.
          </p>
        </HelpSection>
      </div>

      <div className="mt-auto flex items-center gap-2.5 border-t px-6 py-4 text-[13px] text-muted-foreground">
        <InfoIcon aria-hidden="true" className="size-4 shrink-0" />
        <span>
          Код до {formatBytes(MAX_BODY_BYTES)}, трансляция — не дольше 3 секунд.
        </span>
      </div>
    </SheetContent>
  </Sheet>
);
