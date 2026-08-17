import { cn } from "../lib/utils";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
  className?: string;
}

export function Pagination({ currentPage, totalPages, onPageChange, className }: PaginationProps) {
  const pages = Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1);

  return (
    <div className={cn("flex items-center gap-[4px]", className)}>
      <button 
        className="w-8 h-8 flex items-center justify-center rounded text-on-surface-variant hover:bg-surface-variant transition-colors disabled:opacity-50"
        onClick={() => onPageChange?.(Math.max(1, currentPage - 1))}
        disabled={currentPage <= 1}
      >
        <span className="material-symbols-outlined text-[18px]">chevron_left</span>
      </button>
      
      {pages.map(page => (
        <button
          key={page}
          className={cn(
            "w-8 h-8 flex items-center justify-center rounded body-sm transition-colors",
            page === currentPage 
              ? "bg-primary text-on-primary font-bold" 
              : "text-on-surface hover:bg-surface-variant"
          )}
          onClick={() => onPageChange?.(page)}
        >
          {page}
        </button>
      ))}
      
      {totalPages > 5 && (
        <div className="w-8 h-8 flex items-center justify-center text-on-surface-variant">
          ...
        </div>
      )}
      
      <button 
        className="w-8 h-8 flex items-center justify-center rounded text-on-surface-variant hover:bg-surface-variant transition-colors disabled:opacity-50"
        onClick={() => onPageChange?.(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage >= totalPages}
      >
        <span className="material-symbols-outlined text-[18px]">chevron_right</span>
      </button>
    </div>
  );
}
