import { cn } from "../lib/utils";

interface FilterTab {
  id: string;
  label: string;
  color?: string; // e.g. "bg-success"
}

interface FilterTabsProps {
  tabs: FilterTab[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}

export function FilterTabs({ tabs, activeTab, onChange, className }: FilterTabsProps) {
  return (
    <div className={cn("flex bg-surface-container border border-outline-variant rounded-lg p-[4px] gap-[4px]", className)}>
      {tabs.map(tab => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={cn(
              "flex items-center gap-[6px] px-md py-[6px] rounded-md body-sm font-semibold transition-colors",
              isActive 
                ? "bg-surface-variant text-on-surface" 
                : "text-on-surface-variant hover:text-on-surface hover:bg-surface-variant/50"
            )}
          >
            {tab.color && (
              <span className={cn("w-2 h-2 rounded-full", tab.color)} />
            )}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
