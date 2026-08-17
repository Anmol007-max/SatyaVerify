import { cn } from "../lib/utils";

interface TrustScoreBarProps {
  score: number; // 0 to 100
  className?: string;
}

export function TrustScoreBar({ score, className }: TrustScoreBarProps) {
  let colorClass = "bg-success";
  if (score < 50) {
    colorClass = "bg-danger";
  } else if (score < 80) {
    colorClass = "bg-warning";
  }

  return (
    <div className={cn("flex items-center gap-sm", className)}>
      <div className="flex-1 h-2 bg-surface-variant rounded-full overflow-hidden w-24">
        <div 
          className={cn("h-full transition-all duration-500", colorClass)} 
          style={{ width: `${Math.max(0, Math.min(100, score))}%` }}
        />
      </div>
      <span className="body-sm font-semibold">{score.toFixed(1)}%</span>
    </div>
  );
}
