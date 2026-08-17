import { cn } from "../lib/utils";

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const normalized = status.toUpperCase();
  
  let colorClass = "text-on-surface-variant border-outline";
  
  if (["VERIFIED", "CONFIRMED", "SUCCESS"].includes(normalized)) {
    colorClass = "text-success border-success bg-success/10";
  } else if (["MANIPULATED", "ERROR"].includes(normalized)) {
    colorClass = "text-danger border-danger bg-danger/10";
  } else if (["SUSPICIOUS", "PENDING", "WARNING"].includes(normalized)) {
    colorClass = "text-warning border-warning bg-warning/10";
  }

  return (
    <span className={cn("inline-flex items-center px-[8px] py-[2px] rounded text-[10px] font-bold tracking-wider uppercase border", colorClass, className)}>
      {status}
    </span>
  );
}
