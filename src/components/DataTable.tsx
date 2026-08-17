import type { ReactNode } from "react";
import { cn } from "../lib/utils";

interface DataTableProps {
  children: ReactNode;
  className?: string;
}

export function DataTable({ children, className }: DataTableProps) {
  return (
    <div className={cn("w-full overflow-x-auto", className)}>
      <table className="w-full text-left border-collapse" style={{ minWidth: 0 }}>
        {children}
      </table>
    </div>
  );
}

export function TableHead({ children }: { children: ReactNode }) {
  return <thead className="border-b border-outline-variant">{children}</thead>;
}

export function TableRow({ children, className, onClick }: { children: ReactNode; className?: string; onClick?: () => void }) {
  return (
    <tr 
      onClick={onClick}
      className={cn(
        "border-b border-outline-variant/50 last:border-0 hover:bg-surface-variant/50 transition-colors", 
        onClick && "cursor-pointer",
        className
      )}
    >
      {children}
    </tr>
  );
}

export function TableHeader({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <th className={cn("label-md text-on-surface-variant px-[6px] py-[10px] whitespace-nowrap", className)}>
      {children}
    </th>
  );
}

export function TableCell({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <td className={cn("px-[6px] py-[10px] body-sm", className)}>
      {children}
    </td>
  );
}
