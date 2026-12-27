"use client";

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  className?: string;
  children: ReactNode;
};

export function Section({ id, className, children }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-16 md:py-20 relative overflow-hidden", className)}
    >
      <div className="px-0 relative z-10">{children}</div>
    </section>
  );
}
