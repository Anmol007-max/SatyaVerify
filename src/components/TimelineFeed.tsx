import type { ReactNode } from "react";
import { cn } from "../lib/utils";

interface TimelineItem {
  id: string;
  type: 'alert' | 'info' | 'success' | 'neutral';
  title: ReactNode;
  subtitle: string;
  active?: boolean; // For highlighted/filled state
}

interface TimelineFeedProps {
  items: TimelineItem[];
  className?: string;
}

export function TimelineFeed({ items, className }: TimelineFeedProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        
        let dotColor = "bg-outline-variant border-outline-variant";
        if (item.active) {
          dotColor = "bg-primary border-primary";
        } else if (item.type === 'alert') {
          dotColor = "bg-danger border-danger";
        } else if (item.type === 'success') {
          dotColor = "bg-success border-success";
        } else if (item.type === 'info') {
          dotColor = "bg-primary border-primary";
        }
        
        return (
          <div key={item.id} className="relative pl-[24px] pb-lg last:pb-0">
            {/* Vertical line connecting dots */}
            {!isLast && (
              <div className="absolute left-[5px] top-[14px] bottom-[-10px] w-[2px] bg-outline-variant" />
            )}
            
            {/* The Dot */}
            <div className={cn(
              "absolute left-0 top-[4px] w-[12px] h-[12px] rounded-full border-2", 
              item.type === 'neutral' && !item.active ? "bg-surface-container" : dotColor,
              item.active ? "bg-primary border-primary" : dotColor
            )} />
            
            <div className="flex flex-col gap-[2px]">
              <div className={cn("body-sm font-semibold", item.type === 'alert' ? "text-danger" : "text-on-surface")}>
                {item.title}
              </div>
              <div className="body-sm text-on-surface-variant">
                {item.subtitle}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
