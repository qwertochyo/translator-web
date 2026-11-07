import { TriangleAlertIcon } from "lucide-react";

import { MAX_BODY_BYTES } from "@/constants";
import { formatBytes } from "@/utils/format-bytes";

interface TooLargeStateProps {
  size: number;
}

export const TooLargeState = ({ size }: TooLargeStateProps) => (
  <div className="p-5">
    <div className="flex gap-3 rounded-[10px] border border-warning/35 bg-warning/7 px-4 py-3.5">
      <TriangleAlertIcon
        aria-hidden="true"
        className="mt-0.5 size-4.5 shrink-0 text-warning"
      />
      <div className="flex min-w-0 flex-col gap-1.5">
        <span className="font-semibold">
          Код больше {formatBytes(MAX_BODY_BYTES)}
        </span>
        <span className="leading-5.5 text-pretty text-soft">
          Сервер принимает до {formatBytes(MAX_BODY_BYTES)}, а сейчас{" "}
          {formatBytes(size)}. Сократите программу, например уменьшите массивы с
          данными, и запустите трансляцию снова.
        </span>
      </div>
    </div>
  </div>
);
