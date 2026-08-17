import type { ReactNode } from "react";
import { cn } from "../lib/utils";

interface CardProps {
  title?: string;
  icon?: string;
  headerRight?: ReactNode;
  children: ReactNode;
  className?: string;
  noPadding?: boolean;
}

export function Card({ title, icon, headerRight, children, className, noPadding = false }: CardProps) {
  return (
    <div className={cn("bg-surface-container border border-outline-variant rounded-lg flex flex-col", className)}>
      {(title || icon || headerRight) && (
        <div className="flex items-center justify-between p-md border-b border-outline-variant">
          <div className="flex items-center gap-sm">
            {icon && <span className="material-symbols-outlined text-on-surface-variant text-[20px]">{icon}</span>}
            {title && <h3 className="headline-sm">{title}</h3>}
          </div>
          {headerRight && <div>{headerRight}</div>}
        </div>
      )}
      <div className={cn("flex-1", !noPadding && "p-md")}>
        {children}
      </div>
    </div>
  );
}
