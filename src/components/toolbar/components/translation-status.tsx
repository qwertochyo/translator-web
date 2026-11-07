import { cva } from "class-variance-authority";

import { OutputStatus } from "@/constants";
import { formatDuration } from "@/utils/format-duration";

const statusDotVariants = cva("size-[7px] rounded-full", {
  variants: {
    status: {
      [OutputStatus.IDLE]: "",
      [OutputStatus.LOADING]: "",
      [OutputStatus.SUCCESS]: "bg-success",
      [OutputStatus.ERROR]: "bg-destructive",
    },
  },
});

interface TranslationStatusProps {
  status: OutputStatus;
  durationMs: number | undefined;
}

export const TranslationStatus = ({
  status,
  durationMs,
}: TranslationStatusProps) => (
  <>
    {status === OutputStatus.SUCCESS && durationMs !== undefined && (
      <span
        role="status"
        className="flex items-center gap-2 text-[13px] text-muted-foreground"
      >
        <span aria-hidden="true" className={statusDotVariants({ status })} />
        Готово за {formatDuration(durationMs)}
      </span>
    )}
  </>
);
