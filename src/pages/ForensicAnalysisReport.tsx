import { Layout } from "../components/Layout";
import { Card } from "../components/Card";
import { StatusBadge } from "../components/StatusBadge";
import { TimelineFeed } from "../components/TimelineFeed";

export function ForensicAnalysisReport() {
  const provenanceItems = [
    {
      id: "1",
      type: "neutral" as const,
      title: "REGISTERED — Block: 1492834 | Tx: 0x9a...3f",
      subtitle: "2026-10-24 09:12:00 UTC",
      active: false
    },
    {
      id: "2",
      type: "neutral" as const,
      title: "TRANSFERRED — To: Dept of Justice Wallet",
      subtitle: "2026-10-24 09:15:33 UTC",
      active: false
    },
    {
      id: "3",
      type: "neutral" as const,
      title: "ANALYZED — By: SATYAVERIFY Node 04",
      subtitle: "2026-10-24 09:30:12 UTC",
      active: false
    },
    {
      id: "4",
      type: "success" as const,
      title: "VERIFIED — Current State | Consensus Reached",
      subtitle: "2026-10-24 09:35:45 UTC",
      active: true
    }
  ];

  return (
    <Layout topbarVariant="eyebrow">
      <div className="p-xl max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-lg gap-md">
          <div>
            <h1 className="headline-lg text-on-surface mb-xs">Forensic Analysis Report</h1>
            <p className="body-md text-on-surface-variant flex gap-sm items-center">
              Evidence ID: <span className="code-md text-primary bg-primary/10 px-sm py-[2px] rounded">EV-2026-00124</span> | Subject: Interrogation Video 03A
            </p>
          </div>

          <div className="flex items-center gap-md bg-surface-container border border-outline-variant rounded-lg p-md">
            <div>
              <div className="label-md text-on-surface-variant mb-xs">MEDIA TRUST SCORE</div>
              <div className="display-lg text-primary">91%</div>
            </div>
            <div className="w-[1px] h-12 bg-outline-variant mx-sm"></div>
            <div className="flex flex-col gap-xs">
              <div className="body-sm text-on-surface">Deepfake Prob. <span className="font-semibold text-warning">6%</span></div>
              <div className="body-sm text-on-surface">Manipulation <span className="font-semibold text-warning">9%</span></div>
              <StatusBadge status="VERIFIED" className="mt-[2px] w-fit" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          <Card 
            title="AI Analysis Vectors" 
            icon="radar"
            headerRight={<StatusBadge status="COMPLETE" className="bg-surface-variant border-outline text-on-surface" />}
          >
            <div className="grid grid-cols-2 gap-md h-full">
              {[
                { label: 'Face Synthesis', value: '4%' },
                { label: 'Audio Deepfake', value: '2%' },
                { label: 'Frame Drops', value: '1.5%' },
                { label: 'Metadata Anomaly', value: '0%' }
              ].map(stat => (
                <div key={stat.label} className="bg-surface-container-high rounded p-md flex flex-col justify-between">
                  <div className="label-md text-on-surface-variant mb-md">{stat.label}</div>
                  <div className="flex justify-between items-end">
                    <span className="headline-md text-on-surface">{stat.value}</span>
                    <span className="material-symbols-outlined text-success text-[20px]">check_circle</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Digital DNA" icon="fingerprint">
            <div className="flex flex-col gap-md">
              <div>
                <div className="label-md text-on-surface-variant mb-[4px]">SHA-256 HASH</div>
                <div className="code-md text-primary bg-surface-container-high border border-outline-variant rounded p-sm break-all">
                  8F92D6A1B2C3D4E5F6A7B8C9D0E1F2A3B4C5D6E7F8A9B0C1D2E3F4A5B6C7D8E9
                </div>
              </div>
              <div>
                <div className="label-md text-on-surface-variant mb-[4px]">P-HASH</div>
                <div className="code-md text-on-surface">1100101011100010</div>
              </div>
              <div className="flex gap-xl">
                <div>
                  <div className="label-md text-on-surface-variant mb-[4px]">SIZE</div>
                  <div className="body-md text-on-surface">245.8 MB</div>
                </div>
                <div>
                  <div className="label-md text-on-surface-variant mb-[4px]">DATE</div>
                  <div className="body-md text-on-surface">2026-10-24</div>
                </div>
              </div>
            </div>
          </Card>

          <Card 
            title="Manipulation Localization" 
            icon="crop_free"
            headerRight={<StatusBadge status="87% CONF." className="bg-warning/10 border-warning text-warning" />}
            noPadding
          >
            <div className="relative w-full aspect-video bg-surface-container-lowest overflow-hidden flex items-center justify-center">
              {/* SVG Silhouette placeholder */}
              <svg className="w-1/2 h-full text-surface-container opacity-50" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
              
              {/* HUD Overlays */}
              <div className="absolute top-[20%] left-[30%] right-[30%] bottom-[20%] border-2 border-dashed border-warning bg-warning/5 rounded"></div>
              
              <div className="absolute top-[18%] left-[30%] -translate-y-full flex flex-col items-start">
                <div className="bg-surface/80 backdrop-blur border border-outline-variant px-[4px] py-[2px] rounded mb-[2px]">
                  <span className="code-md text-warning text-[10px]">SUBJ_01_DETECT</span>
                </div>
              </div>

              <div className="absolute bottom-[18%] right-[30%] translate-y-full">
                <div className="bg-surface/80 backdrop-blur border border-outline-variant px-[4px] py-[2px] rounded">
                  <span className="code-md text-on-surface text-[10px]">WARN: SYNTHETIC REGION</span>
                </div>
              </div>

              {/* Status Strip */}
              <div className="absolute bottom-0 left-0 right-0 h-[24px] bg-surface-container-high/90 backdrop-blur border-t border-outline-variant px-sm flex items-center justify-between">
                <span className="code-md text-success text-[10px]">SYSTEM STATUS: OPERATIONAL</span>
                <div className="w-[100px] h-[10px] opacity-75">
                  <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="w-full h-full stroke-success fill-none" strokeWidth="1">
                    <path d="M0 5 L10 5 L15 2 L20 8 L25 5 L100 5" />
                  </svg>
                </div>
              </div>
            </div>
          </Card>

          <Card title="Blockchain Provenance" icon="link">
            <TimelineFeed items={provenanceItems} />
          </Card>
        </div>
      </div>
    </Layout>
  );
}
