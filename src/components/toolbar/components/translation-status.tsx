import { cva } from "class-variance-authority";

import { MAX_BODY_BYTES, OutputStatus } from "@/constants";
import { formatBytes } from "@/utils/format-bytes";
import { formatDuration } from "@/utils/format-duration";

const getStatusLabel = ({
  requestSize,
  status,
  durationMs,
  errorLine,
}: TranslationStatusProps) => {
  if (status === OutputStatus.TOO_LARGE) {
    return `Больше лимита на ${formatBytes(requestSize - MAX_BODY_BYTES)}`;
  }

  if (status === OutputStatus.SUCCESS && durationMs !== undefined) {
    return `Готово за ${formatDuration(durationMs)}`;
  }

  if (status === OutputStatus.SYNTAX_ERROR) {
    return errorLine === undefined
      ? "Ошибка в коде"
      : `Ошибка в строке ${errorLine}`;
  }

  if (status === OutputStatus.OFFLINE) {
    return "Нет связи с сервером";
  }

  if (status === OutputStatus.SERVER_ERROR) {
    return "Сбой сервера";
  }

  return null;
};

const translationStatusVariants = cva("flex items-center gap-2 text-[13px]", {
  variants: {
    status: {
      [OutputStatus.IDLE]: "",
      [OutputStatus.LOADING]: "",
      [OutputStatus.SUCCESS]: "text-muted-foreground",
      [OutputStatus.SYNTAX_ERROR]: "text-destructive",
      [OutputStatus.OFFLINE]: "text-destructive",
      [OutputStatus.SERVER_ERROR]: "text-destructive",
      [OutputStatus.TOO_LARGE]: "text-warning",
    },
  },
});

const statusDotVariants = cva("size-[7px] rounded-full", {
  variants: {
    status: {
      [OutputStatus.IDLE]: "",
      [OutputStatus.LOADING]: "",
      [OutputStatus.SUCCESS]: "bg-success",
      [OutputStatus.SYNTAX_ERROR]: "bg-destructive",
      [OutputStatus.OFFLINE]: "bg-destructive",
      [OutputStatus.SERVER_ERROR]: "bg-destructive",
      [OutputStatus.TOO_LARGE]: "bg-warning",
    },
  },
});

interface TranslationStatusProps {
  requestSize: number;
  status: OutputStatus;
  durationMs: number | undefined;
  errorLine: number | undefined;
}

export const TranslationStatus = (props: TranslationStatusProps) => {
  const label = getStatusLabel(props);

  return (
    <>
      {label && (
        <span
          role="status"
          className={translationStatusVariants({ status: props.status })}
        >
          <span
            aria-hidden="true"
            className={statusDotVariants({ status: props.status })}
          />
          {label}
        </span>
      )}
    </>
  );
};
