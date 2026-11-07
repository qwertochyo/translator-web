import { BookOpenIcon, GitBranchIcon, MenuIcon } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { REPOSITORY_URL } from "@/constants";
import { cn } from "@/utils/cn";

interface HeaderProps {
  onOpenHelp: () => void;
}

export const Header = ({ onOpenHelp }: HeaderProps) => {
  return (
    <header className="flex items-center justify-between gap-3 border-b py-1.5 pr-1.5 pl-4 md:py-2.5 md:pr-4">
      <div className="flex items-center gap-3">
        <span
          className="flex size-7 items-center justify-center rounded-md bg-primary font-mono text-xl font-bold text-primary-foreground"
          aria-hidden="true"
        >
          C
        </span>
        <h1 className="text-xl font-semibold">Транслятор</h1>
        <span className="hidden rounded-sm border px-2 py-1 font-mono text-xs leading-4 text-muted-foreground md:inline">
          C++ → C99
        </span>
      </div>

      <div className="hidden items-center gap-1 md:flex">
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

      <div className="flex items-center md:hidden">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Справка"
          onClick={onOpenHelp}
          className="size-11 text-soft"
        >
          <BookOpenIcon className="size-5" />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                aria-label="Меню"
                className="size-11 text-soft"
              />
            }
          >
            <MenuIcon className="size-5" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem
              render={
                <a href={REPOSITORY_URL} target="_blank" rel="noreferrer" />
              }
              className="px-2.5 py-2"
            >
              <GitBranchIcon />
              Репозиторий
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};
