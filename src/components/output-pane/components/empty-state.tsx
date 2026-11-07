import { ArrowRightIcon, FileCodeIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";

const KBD_CLASS_NAME =
  "h-auto border border-b-2 border-input px-1.5 py-px font-mono text-soft";

export const EmptyState = () => (
  <div className="flex h-full items-center justify-center p-8">
    <div className="flex max-w-90 flex-col items-center gap-3 text-center">
      <div
        aria-hidden="true"
        className="flex size-11 items-center justify-center rounded-xl border bg-muted text-muted-foreground"
      >
        <FileCodeIcon className="size-5" />
      </div>
      <h2 className="mt-1 text-base font-semibold">Здесь появится код на C</h2>
      <p className="leading-[22px] text-pretty text-muted-foreground">
        Вставьте программу слева или выберите пример, затем нажмите
        «Транслировать».
      </p>
      <div className="mt-1 flex items-center gap-1.5 text-[13px] text-muted-foreground">
        <Kbd className={KBD_CLASS_NAME}>Ctrl</Kbd>
        <span>+</span>
        <Kbd className={KBD_CLASS_NAME}>Enter</Kbd>
      </div>
      <Button
        variant="ghost"
        size="sm"
        className="mt-2 text-sky-700 dark:text-sky-300"
      >
        Что поддерживает транслятор
        <ArrowRightIcon />
      </Button>
    </div>
  </div>
);
