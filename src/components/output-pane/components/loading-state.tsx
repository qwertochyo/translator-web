import { cn } from "@/utils/cn";

const SKELETON_LINES = [
  "w-35",
  null,
  "w-43",
  "ml-8 w-25",
  "ml-16 w-18",
  "ml-8 w-3",
  "ml-8 w-54",
  "w-3",
  null,
  "w-31",
  "ml-8 w-12",
  "ml-8 w-43",
  "ml-8 w-31",
  "ml-8 w-58",
  "ml-16 w-74",
  "ml-8 w-3",
];

export const LoadingState = () => (
  <div aria-busy="true" className="relative h-full overflow-hidden">
    <div
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-0.5 overflow-hidden bg-muted"
    >
      <div className="h-full w-[30%] bg-ring motion-safe:animate-progress" />
    </div>
    <div
      aria-hidden="true"
      className="flex flex-col gap-2.5 py-4 pr-6 pl-14 motion-safe:animate-pulse"
    >
      {SKELETON_LINES.map((lineClassName, index) => (
        <div
          key={index}
          className={cn(
            "h-3",
            lineClassName && "rounded-sm bg-panel-border",
            lineClassName,
          )}
        />
      ))}
    </div>
    <div className="absolute inset-x-0 bottom-5 flex justify-center">
      <span
        role="status"
        className="rounded-full border bg-panel-header px-3 py-1.5 text-[13px] text-muted-foreground"
      >
        Отправляем код на сервер…
      </span>
    </div>
  </div>
);
