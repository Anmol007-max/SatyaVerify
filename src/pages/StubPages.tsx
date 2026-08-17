import { Layout } from "../components/Layout";
import { Card } from "../components/Card";

export function Verification() {
  return (
    <Layout searchPlaceholder="Search verification queue...">
      <div className="p-xl max-w-[1200px] mx-auto">
        <div className="mb-lg">
          <h1 className="headline-lg text-on-surface mb-xs">Verification Queue</h1>
          <p className="body-md text-on-surface-variant">Manually review items flagged for analyst confirmation.</p>
        </div>
        <Card className="min-h-[400px] flex items-center justify-center">
          <p className="text-on-surface-variant">Queue is currently empty.</p>
        </Card>
      </div>
    </Layout>
  );
}

export function Provenance() {
  return (
    <Layout searchPlaceholder="Search custody chain by ID...">
      <div className="p-xl max-w-[1200px] mx-auto">
        <div className="mb-lg">
          <h1 className="headline-lg text-on-surface mb-xs">Provenance Explorer</h1>
          <p className="body-md text-on-surface-variant">Trace the full custody chain of any registered asset.</p>
        </div>
        <Card className="min-h-[400px] flex items-center justify-center">
          <p className="text-on-surface-variant">Select an asset to view provenance.</p>
        </Card>
      </div>
    </Layout>
  );
}

export function Reports() {
  return (
    <Layout searchPlaceholder="Search reports...">
      <div className="p-xl max-w-[1200px] mx-auto">
        <div className="mb-lg">
          <h1 className="headline-lg text-on-surface mb-xs">Reports</h1>
          <p className="body-md text-on-surface-variant">Generate and export compliance and integrity summaries.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
          {["Weekly Integrity Summary", "Chain of Custody Export", "Deepfake Incident Log"].map(title => (
            <Card key={title} title={title}>
              <p className="body-sm text-on-surface-variant mb-lg">Export a comprehensive log in CSV or PDF format.</p>
              <button className="w-full py-sm bg-surface-variant hover:bg-surface-container-high transition-colors text-on-surface label-md rounded">
                GENERATE
              </button>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}
