import { ReactNode } from "react";
import { cn } from "../lib/utils";
import { Card } from "./Card";

interface StatCardProps {
  title: string;
  icon: string;
  value: string | number;
  supportingText: string;
  sentiment?: 'success' | 'warning' | 'danger' | 'neutral';
}

export function StatCard({ title, icon, value, supportingText, sentiment = 'neutral' }: StatCardProps) {
  let sentimentColor = "text-on-surface-variant";
  if (sentiment === 'success') sentimentColor = "text-success";
  if (sentiment === 'warning') sentimentColor = "text-warning";
  if (sentiment === 'danger') sentimentColor = "text-danger";

  return (
    <Card className="p-md">
      <div className="flex justify-between items-start mb-sm">
        <span className="label-md text-on-surface-variant">{title}</span>
        <span className="material-symbols-outlined text-on-surface-variant text-[20px]">{icon}</span>
      </div>
      <div className="headline-lg mb-xs">{value}</div>
      <div className={cn("body-sm", sentimentColor)}>{supportingText}</div>
    </Card>
  );
}
