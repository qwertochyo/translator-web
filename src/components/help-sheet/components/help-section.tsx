import type { ReactNode } from "react";

interface HelpSectionProps {
  title: string;
  children: ReactNode;
}

export const HelpSection = ({ title, children }: HelpSectionProps) => (
  <section className="flex flex-col gap-2">
    <h3 className="text-[13px] leading-4.5 font-semibold text-foreground">
      {title}
    </h3>
    {children}
  </section>
);
