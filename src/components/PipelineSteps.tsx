import { cn } from "../lib/utils";

interface PipelineStep {
  id: string;
  title: string;
  description: string;
  state: 'pending' | 'active' | 'complete';
}

interface PipelineStepsProps {
  steps: PipelineStep[];
  className?: string;
}

export function PipelineSteps({ steps, className }: PipelineStepsProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        const isPending = step.state === 'pending';
        const isActive = step.state === 'active';
        const isComplete = step.state === 'complete';

        return (
          <div key={step.id} className="relative pl-[40px] pb-lg last:pb-0 min-h-[64px]">
            {/* Vertical connection line */}
            {!isLast && (
              <div className={cn(
                "absolute left-[15px] top-[32px] bottom-[-8px] w-[2px]",
                isComplete ? "bg-primary" : "bg-outline-variant"
              )} />
            )}

            {/* Step indicator */}
            <div className={cn(
              "absolute left-0 top-0 w-[32px] h-[32px] rounded-full flex items-center justify-center border-2 z-10",
              isPending && "border-outline-variant bg-surface-container text-outline-variant",
              isActive && "border-primary bg-primary text-on-primary",
              isComplete && "border-success bg-success text-on-surface"
            )}>
              {isComplete ? (
                <span className="material-symbols-outlined text-[18px]">check</span>
              ) : isActive ? (
                <span className="material-symbols-outlined text-[18px] animate-spin">refresh</span>
              ) : (
                <span className="label-md m-0 p-0 text-[12px]">{index + 1}</span>
              )}
            </div>

            <div className="flex flex-col justify-center min-h-[32px] pt-[4px]">
              <div className={cn("body-md font-semibold", 
                isPending ? "text-on-surface-variant" : "text-on-surface"
              )}>
                {step.title}
              </div>
              <div className={cn("body-sm", 
                isPending ? "text-outline-variant" : "text-on-surface-variant"
              )}>
                {step.description}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
