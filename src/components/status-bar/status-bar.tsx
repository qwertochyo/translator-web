import { cva } from "class-variance-authority";

import { SERVER_ADDRESS, ServerStatus } from "@/constants";

import { useStatusBar } from "./hooks/use-status-bar";

const SERVER_STATUS_LABELS: Record<ServerStatus, string> = {
  [ServerStatus.CHECKING]: "Проверяем сервер",
  [ServerStatus.ONLINE]: "Сервер доступен",
  [ServerStatus.OFFLINE]: "Сервер недоступен",
};

const serverStatusVariants = cva("flex items-center gap-2", {
  variants: {
    status: {
      [ServerStatus.CHECKING]: "",
      [ServerStatus.ONLINE]: "",
      [ServerStatus.OFFLINE]: "text-destructive",
    },
  },
});

const statusDotVariants = cva("size-[7px] rounded-full", {
  variants: {
    status: {
      [ServerStatus.CHECKING]: "bg-faint",
      [ServerStatus.ONLINE]: "bg-success",
      [ServerStatus.OFFLINE]: "bg-destructive",
    },
  },
});

interface StatusBarProps {
  line: number;
  column: number;
}

export const StatusBar = ({ line, column }: StatusBarProps) => {
  const { state } = useStatusBar();

  return (
    <footer className="hidden flex-wrap items-center justify-between gap-3 border-t px-4 py-1.5 text-xs leading-4.5 text-muted-foreground md:flex">
      <div className="flex flex-wrap items-center gap-4">
        <span>
          Строка {line}, столбец {column}
        </span>
        <span>UTF-8</span>
      </div>
      <div
        role="status"
        className={serverStatusVariants({ status: state.serverStatus })}
      >
        <span
          aria-hidden="true"
          className={statusDotVariants({ status: state.serverStatus })}
        />
        {SERVER_STATUS_LABELS[state.serverStatus]} · {SERVER_ADDRESS}
      </div>
    </footer>
  );
};
