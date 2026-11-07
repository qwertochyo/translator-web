import type { VariantProps } from "class-variance-authority";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cva } from "class-variance-authority";

import { cn } from "@/utils/cn";

const iconBoxVariants = cva(
  "flex size-11 items-center justify-center rounded-xl border",
  {
    variants: {
      tone: {
        neutral: "bg-muted text-muted-foreground",
        destructive: "border-destructive/30 bg-destructive/8 text-destructive",
      },
    },
    defaultVariants: {
      tone: "neutral",
    },
  },
);

interface CenteredStateProps extends VariantProps<typeof iconBoxVariants> {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
  children?: ReactNode;
}

export const CenteredState = ({
  icon: Icon,
  tone,
  title,
  description,
  className,
  children,
}: CenteredStateProps) => (
  <div className="flex h-full items-center justify-center p-8">
    <div
      className={cn(
        "flex max-w-100 flex-col items-center gap-3 text-center",
        className,
      )}
    >
      <div aria-hidden="true" className={iconBoxVariants({ tone })}>
        <Icon className="size-5" />
      </div>
      <h2 className="mt-1 text-base font-semibold">{title}</h2>
      <p className="leading-5.5 text-pretty text-muted-foreground">
        {description}
      </p>
      {children}
    </div>
  </div>
);
