import { cn } from "../lib/utils";

interface TopBarProps {
  variant?: 'search' | 'eyebrow';
  eyebrowText?: string;
  searchPlaceholder?: string;
}

export function TopBar({ variant = 'search', eyebrowText = "FORENSIC ANALYSIS REPORT", searchPlaceholder = "Search ID, Hash, or Analyst..." }: TopBarProps) {
  return (
    <div className="sticky top-0 z-50 h-[72px] bg-surface/95 backdrop-blur border-b border-outline-variant flex items-center justify-between px-xl">
      <div className="flex-1 max-w-[450px]">
        {variant === 'search' ? (
          <div className="relative flex items-center">
            <span className="material-symbols-outlined absolute left-md text-on-surface-variant text-[20px]">search</span>
            <input 
              type="text" 
              placeholder={searchPlaceholder}
              className="w-full bg-surface-container-low border border-outline-variant rounded-lg py-sm pl-[44px] pr-md text-on-surface body-md placeholder:text-on-surface-variant focus:outline-none focus:border-primary transition-colors"
            />
          </div>
        ) : (
          <div className="label-md tracking-widest text-on-surface-variant">
            {eyebrowText}
          </div>
        )}
      </div>

      <div className="flex items-center gap-md">
        <div className="hidden sm:flex bg-surface-container-high border border-outline-variant rounded-lg px-md py-xs label-md">
          Agency: Federal Bureau
        </div>
        
        <button className="relative w-10 h-10 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant transition-colors">
          <span className="material-symbols-outlined text-[24px]">notifications</span>
          <span className="absolute top-[8px] right-[10px] w-2 h-2 bg-primary rounded-full border border-surface"></span>
        </button>
        
        <button className="w-10 h-10 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant transition-colors">
          <span className="material-symbols-outlined text-[24px]">account_circle</span>
        </button>
      </div>
    </div>
  );
}
