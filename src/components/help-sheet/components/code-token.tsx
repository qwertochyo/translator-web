import type { VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

import { cva } from "class-variance-authority";

const codeTokenVariants = cva("font-mono text-[12.5px]", {
  variants: {
    variant: {
      chip: "rounded-md border bg-panel-header px-2 py-0.5 leading-4.5",
      inline: "rounded-sm bg-muted px-1.25 py-px",
    },
    tone: {
      plain: "text-zinc-800 dark:text-zinc-200",
      type: "text-sky-700 dark:text-sky-300",
      keyword: "text-violet-700 dark:text-violet-300",
      function: "text-amber-700 dark:text-amber-300",
      directive: "text-pink-700 dark:text-pink-300",
    },
  },
  defaultVariants: {
    variant: "chip",
    tone: "plain",
  },
});

interface CodeTokenProps extends VariantProps<typeof codeTokenVariants> {
  children: ReactNode;
}

export const CodeToken = ({ variant, tone, children }: CodeTokenProps) => (
  <code className={codeTokenVariants({ variant, tone })}>{children}</code>
);
