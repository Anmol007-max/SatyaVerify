import { useState, useRef } from "react";
import { cn } from "../lib/utils";

interface DropzoneProps {
  onFileSelect: (file: File) => void;
  selectedFile?: File | null;
  className?: string;
}

export function Dropzone({ onFileSelect, selectedFile, className }: DropzoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };

  const fileChips = ['MP4', 'MOV', 'JPG', 'PNG', 'WAV', 'PDF'];

  return (
    <div 
      className={cn(
        "border-2 border-dashed rounded-xl p-xl flex flex-col items-center justify-center text-center cursor-pointer transition-colors duration-200",
        isDragOver ? "border-primary bg-primary/5" : "border-outline-variant hover:border-outline",
        className
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
    >
      <input 
        type="file" 
        className="hidden" 
        ref={inputRef} 
        onChange={handleChange}
      />
      
      <div className="w-[64px] h-[64px] bg-surface-container-high rounded-xl flex items-center justify-center mb-lg">
        <span className="material-symbols-outlined text-primary text-[32px]">upload_file</span>
      </div>

      {selectedFile ? (
        <div className="flex flex-col items-center">
          <h3 className="headline-sm text-primary mb-xs">{selectedFile.name}</h3>
          <p className="body-md text-on-surface-variant">Ready for analysis</p>
        </div>
      ) : (
        <>
          <h3 className="headline-sm mb-xs">Drag and drop media files here</h3>
          <p className="body-md text-on-surface-variant mb-lg">or click to browse from your device</p>
          
          <div className="flex flex-wrap gap-sm justify-center">
            {fileChips.map(chip => (
              <span key={chip} className="px-sm py-[2px] bg-surface-container-high border border-outline-variant rounded text-[12px] font-mono text-on-surface-variant">
                {chip}
              </span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
