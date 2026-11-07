import { BookOpenIcon, GitBranchIcon } from "lucide-react";

import { REPOSITORY_URL } from "@/constants";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";

interface HeaderProps {
  onOpenHelp: () => void;
}

export const Header = ({ onOpenHelp }: HeaderProps) => {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b py-2.5 px-4">
      <div className="flex items-center gap-3">
        <span
          className="flex size-7 items-center justify-center rounded-md bg-primary font-mono text-xl font-bold text-primary-foreground"
          aria-hidden="true"
        >
          C
        </span>
        <h1 className="text-xl font-semibold">Транслятор</h1>
        <span className="rounded-sm border px-2 py-1 font-mono text-xs leading-4 text-muted-foreground">
          C++ → C99
        </span>
      </div>
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          onClick={onOpenHelp}
          className="gap-2 px-3 text-soft"
        >
          <BookOpenIcon />
          Справка
        </Button>
        <a
          href={REPOSITORY_URL}
          target="_blank"
          rel="noreferrer"
          className={cn(
            buttonVariants({ variant: "ghost" }),
            "gap-2 px-3 text-soft",
          )}
        >
          <GitBranchIcon />
          Репозиторий
        </a>
      </div>
    </header>
  );
};
