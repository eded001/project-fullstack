"use client";

import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

type MenuToggleIconProps = {
  open: boolean;
  className?: string;
  duration?: number;
};

export function MenuToggleIcon({
  open,
  className,
  duration = 300,
}: MenuToggleIconProps) {
  return (
    <span className={cn("relative block", className)}>
      <Menu
        className={cn(
          "absolute inset-0 transition-all",
          open
            ? "rotate-90 scale-0 opacity-0"
            : "rotate-0 scale-100 opacity-100",
        )}
        style={{ transitionDuration: `${duration}ms` }}
      />

      <X
        className={cn(
          "absolute inset-0 transition-all",
          open
            ? "rotate-0 scale-100 opacity-100"
            : "-rotate-90 scale-0 opacity-0",
        )}
        style={{ transitionDuration: `${duration}ms` }}
      />
    </span>
  );
}
