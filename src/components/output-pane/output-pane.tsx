import { CopyIcon, DownloadIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

export const OutputPane = () => (
  <section
    aria-label="Результат на C"
    className="flex h-full flex-col overflow-hidden rounded-xl border bg-card"
  >
    <div className="flex h-11 shrink-0 items-center justify-between gap-3 border-b border-panel-border bg-panel-header pr-2 pl-3.5">
      <div className="flex items-center gap-2.5">
        <span className="rounded-sm border bg-muted px-1.5 py-0.5 font-mono text-[11.5px] leading-4 font-semibold">
          C99
        </span>
        <span className="font-mono text-[13px] text-soft">main.c</span>
      </div>
      <div className="flex items-center gap-1">
        <Button variant="outline" size="sm" disabled>
          <CopyIcon />
          Копировать
        </Button>
        <Button variant="ghost" size="sm" className="text-soft" disabled>
          <DownloadIcon />
          Скачать .c
        </Button>
      </div>
    </div>
    <div className="flex-1" />
  </section>
);
