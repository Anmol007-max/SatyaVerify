import { useNavigate } from "react-router-dom";
import { Layout } from "../components/Layout";
import { StatCard } from "../components/StatCard";
import { Card } from "../components/Card";
import { DataTable, TableHead, TableHeader, TableRow, TableCell } from "../components/DataTable";
import { StatusBadge } from "../components/StatusBadge";
import { TimelineFeed } from "../components/TimelineFeed";
import { getFileTypeIcon } from "../lib/utils";
import { mockInvestigations } from "../data/mockData";

export function Dashboard() {
  const navigate = useNavigate();

  const activityItems = [
    {
      id: "1",
      type: "alert" as const,
      title: "Alert: Deepfake signature detected in EV-2023-885B.",
      subtitle: "10 mins ago · Engine V4.2"
    },
    {
      id: "2",
      type: "neutral" as const,
      title: "Analyst J. Doe initiated manual review on EV-2023-886C.",
      subtitle: "45 mins ago · Case #902"
    },
    {
      id: "3",
      type: "success" as const,
      title: "Batch verification completed. 14 items cryptographically sealed.",
      subtitle: "2 hours ago · Automated Node"
    },
    {
      id: "4",
      type: "neutral" as const,
      title: "New evidence vault sync initiated from Field Office B.",
      subtitle: "5 hours ago · Ingestion API"
    }
  ];

  return (
    <Layout>
      <div className="p-xl max-w-[1600px] mx-auto">
        <div className="mb-lg">
          <h1 className="headline-lg text-on-surface mb-xs">Digital Media Integrity Dashboard</h1>
          <p className="body-md text-on-surface-variant">Monitor authenticity, manipulation, and provenance of registered digital evidence.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md mb-lg">
          <StatCard 
            title="Total Media Analyzed" 
            icon="bar_chart" 
            value="14,208" 
            supportingText="↗ +12% this week" 
            sentiment="success" 
          />
          <StatCard 
            title="Potential Deepfakes" 
            icon="visibility_off" 
            value="842" 
            supportingText="⚠ Requires Manual Review" 
            sentiment="warning" 
          />
          <StatCard 
            title="Verified Media" 
            icon="verified_user" 
            value="11,045" 
            supportingText="Cryptographically sealed" 
            sentiment="neutral" 
          />
          <StatCard 
            title="Integrity Alerts" 
            icon="notifications_active" 
            value="24" 
            supportingText="! Active tampering detected" 
            sentiment="danger" 
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
          <div className="lg:col-span-2">
            <Card 
              title="Recent Investigations" 
              icon="list_alt"
              noPadding
              headerRight={
                <button className="px-md py-[6px] rounded border border-outline-variant text-on-surface hover:bg-surface-variant transition-colors label-md">
                  EXPORT CSV
                </button>
              }
            >
              <DataTable className="text-[13px]">
                <colgroup>
                  <col style={{ width: '14%' }} />
                  <col style={{ width: '22%' }} />
                  <col style={{ width: '18%' }} />
                  <col style={{ width: '13%' }} />
                  <col style={{ width: '18%' }} />
                  <col style={{ width: '15%' }} />
                </colgroup>
                <TableHead>
                  <TableRow>
                    <TableHeader>Evidence ID</TableHeader>
                    <TableHeader>File / Type</TableHeader>
                    <TableHeader>AI Assessment</TableHeader>
                    <TableHeader>Integrity</TableHeader>
                    <TableHeader>Provenance</TableHeader>
                    <TableHeader>Date</TableHeader>
                  </TableRow>
                </TableHead>
                <tbody>
                  {mockInvestigations.map((row) => (
                    <TableRow key={row.id} onClick={() => navigate(`/analysis/${row.id}`)}>
                      <TableCell className="code-md text-primary text-[12px] whitespace-nowrap">{row.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-[4px] truncate">
                          <span className="material-symbols-outlined text-[16px] text-on-surface-variant flex-shrink-0">
                            {getFileTypeIcon(row.type)}
                          </span>
                          <span className="truncate">{row.filename}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className={row.assessmentScore > 90 && row.integrity === "MANIPULATED" ? "text-danger font-semibold" : ""}>
                          {row.assessmentLabel}
                        </span>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={row.integrity} />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-[4px] text-on-surface-variant">
                          {row.provenance === 'Uploading...' && (
                            <span className="material-symbols-outlined text-[14px] animate-spin flex-shrink-0">refresh</span>
                          )}
                          {row.provenance !== 'Uploading...' && (
                            <span className="material-symbols-outlined text-[14px] flex-shrink-0">
                              {row.provenance.includes('Blockchain') ? 'link' : row.provenance.includes('Match') ? 'find_in_page' : 'warning'}
                            </span>
                          )}
                          <span className="truncate">{row.provenance}</span>
                        </div>
                      </TableCell>
                      <TableCell className="whitespace-nowrap">{row.date}</TableCell>
                    </TableRow>
                  ))}
                </tbody>
              </DataTable>
              <div className="p-md border-t border-outline-variant">
                <button 
                  onClick={() => navigate('/vault')}
                  className="w-full text-center text-primary hover:text-primary-container transition-colors label-md"
                >
                  VIEW ALL RECORDS →
                </button>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card title="System Activity" icon="monitoring">
              <TimelineFeed items={activityItems} />
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
