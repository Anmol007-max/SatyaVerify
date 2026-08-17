import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "../components/Layout";
import { Card } from "../components/Card";
import { Dropzone } from "../components/Dropzone";
import { PipelineSteps } from "../components/PipelineSteps";

export function AnalyzeMedia() {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);

  const steps = [
    { id: "1", title: "File Received", description: "Secure ingestion & integrity check" },
    { id: "2", title: "Metadata Extracted", description: "EXIF, header anomalies, geodata" },
    { id: "3", title: "AI Forensic Analysis", description: "Deepfake detection & noise print" },
    { id: "4", title: "Digital Fingerprint Generated", description: "SHA-256 hash creation" },
    { id: "5", title: "Provenance Checked", description: "Cross-reference distributed ledger" },
    { id: "6", title: "Verification Completed", description: "Final report & vault storage" }
  ];

  const handleStartAnalysis = () => {
    if (!selectedFile || isAnalyzing) return;
    
    setIsAnalyzing(true);
    setCurrentStepIndex(0);

    // Simulate progress
    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step >= steps.length) {
        clearInterval(interval);
        setTimeout(() => {
          navigate("/analysis/NEW-1234");
        }, 800);
      } else {
        setCurrentStepIndex(step);
      }
    }, 1000);
  };

  const mappedSteps = steps.map((s, i) => ({
    ...s,
    state: (i < currentStepIndex ? 'complete' : i === currentStepIndex ? 'active' : 'pending') as 'complete'|'active'|'pending'
  }));

  return (
    <Layout searchPlaceholder="Search evidence vault, hash...">
      <div className="p-xl max-w-[1400px] mx-auto">
        <div className="mb-lg">
          <h1 className="headline-lg text-on-surface mb-xs">Analyze Media</h1>
          <p className="body-md text-on-surface-variant">Upload multimedia files for deep forensic extraction, AI analysis, and blockchain provenance verification.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
          <div className="lg:col-span-2 flex flex-col gap-lg">
            <Dropzone 
              selectedFile={selectedFile} 
              onFileSelect={setSelectedFile} 
              className="min-h-[400px]" 
            />

            <Card>
              <div className="flex items-start gap-md mb-md">
                <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-on-surface">shield</span>
                </div>
                <div>
                  <h3 className="headline-sm mb-xs">Data Privacy & Security Protocol</h3>
                  <p className="body-sm text-on-surface-variant">
                    All uploaded media is subjected to off-chain temporary storage for analysis. Only cryptographic hashes and metadata fingerprints are committed to the blockchain for permanent verification.
                  </p>
                </div>
              </div>
              
              <div className="flex justify-end gap-md mt-md">
                <button 
                  className="flex items-center gap-xs px-md py-sm rounded border border-outline-variant text-on-surface hover:bg-surface-variant transition-colors label-md"
                  onClick={() => document.querySelector('input[type="file"]')?.dispatchEvent(new MouseEvent('click'))}
                >
                  <span className="material-symbols-outlined text-[18px]">folder_open</span>
                  BROWSE FILES
                </button>
                <button 
                  className="flex items-center gap-xs px-md py-sm rounded bg-primary text-on-primary hover:bg-primary-container disabled:opacity-50 disabled:hover:bg-primary transition-colors label-md"
                  disabled={!selectedFile || isAnalyzing}
                  onClick={handleStartAnalysis}
                >
                  <span className="material-symbols-outlined text-[18px]">play_arrow</span>
                  START ANALYSIS
                </button>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card title="Analysis Pipeline" icon="account_tree">
              <p className="body-sm text-on-surface-variant mb-lg pb-md border-b border-outline-variant">
                {isAnalyzing ? "Analysis in progress..." : "Awaiting media ingestion to initialize forensic workflow."}
              </p>
              <PipelineSteps steps={mappedSteps} />
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
