import { useState } from "react";
import { Layout } from "../components/Layout";
import { StatCard } from "../components/StatCard";
import { Card } from "../components/Card";
import { DataTable, TableHead, TableHeader, TableRow, TableCell } from "../components/DataTable";
import { Pagination } from "../components/Pagination";
import { mockLedgerEntries } from "../data/mockData";
import { cn } from "../lib/utils";

export function BlockchainRecords() {
  const [currentPage, setCurrentPage] = useState(1);

  const getEventTagClass = (type: string) => {
    switch(type) {
      case 'Registration': return 'bg-surface-variant text-on-surface-variant';
      case 'Analysis': return 'bg-primary/20 text-primary border-primary/30';
      case 'Transfer': return 'bg-warning/20 text-warning border-warning/30';
      case 'Verification': return 'bg-secondary/20 text-secondary border-secondary/30';
      default: return 'bg-surface-variant text-on-surface';
    }
  };

  return (
    <Layout searchPlaceholder="Search records, block hashes, or IDs...">
      <div className="p-xl max-w-[1600px] mx-auto flex flex-col h-[calc(100vh-72px)]">
        <div className="mb-lg shrink-0">
          <h1 className="headline-lg text-on-surface mb-xs">Blockchain Records</h1>
          <p className="body-md text-on-surface-variant">Immutable ledger of all registration, transfer, and verification events securely anchored to the distributed network.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md mb-lg shrink-0">
          <StatCard 
            title="Total Blocks" 
            icon="view_in_ar" 
            value="1,402,893" 
            supportingText="↗ +142 this hour" 
          />
          <StatCard 
            title="Total Transactions" 
            icon="receipt_long" 
            value="8,921,455" 
            supportingText="Avg 2.4s confirmation" 
          />
          <StatCard 
            title="Active Nodes" 
            icon="hub" 
            value="412" 
            supportingText="100% Network Health" 
            sentiment="success" 
          />
          <StatCard 
            title="Last Registered" 
            icon="update" 
            value="EV-992-A1B" 
            supportingText="2 mins ago" 
          />
        </div>

        <Card 
          className="flex-1 flex flex-col min-h-0" 
          noPadding
          title="Recent Ledger Entries"
          icon="receipt_long"
          headerRight={
            <div className="flex gap-md">
              <button className="flex items-center gap-xs px-md py-[6px] rounded border border-outline-variant text-on-surface hover:bg-surface-variant transition-colors label-md">
                <span className="material-symbols-outlined text-[18px]">filter_list</span>
                FILTER
              </button>
              <button className="flex items-center gap-xs px-md py-[6px] rounded bg-primary text-on-primary hover:bg-primary-container transition-colors label-md">
                EXPORT CSV
              </button>
            </div>
          }
        >
          <div className="flex-1 overflow-y-auto">
            <DataTable>
              <TableHead>
                <TableRow>
                  <TableHeader>Evidence ID</TableHeader>
                  <TableHeader>Transaction Hash</TableHeader>
                  <TableHeader>Event Type</TableHeader>
                  <TableHeader>Timestamp</TableHeader>
                  <TableHeader>Smart Contract</TableHeader>
                  <TableHeader>Status</TableHeader>
                </TableRow>
              </TableHead>
              <tbody>
                {mockLedgerEntries.map((row, i) => (
                  <TableRow key={`${row.id}-${i}`}>
                    <TableCell className="text-on-surface">{row.id}</TableCell>
                    <TableCell className="code-md text-primary">{row.txHash}</TableCell>
                    <TableCell>
                      <span className={cn("px-xs py-[2px] rounded border text-[12px] font-semibold tracking-wide", getEventTagClass(row.eventType))}>
                        {row.eventType}
                      </span>
                    </TableCell>
                    <TableCell className="code-md text-on-surface-variant">{row.timestamp}</TableCell>
                    <TableCell className="code-md">{row.contract}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-[4px]">
                        {row.status === 'Pending' && (
                          <span className="material-symbols-outlined text-[14px] text-warning animate-spin">refresh</span>
                        )}
                        <span className={cn("font-bold text-[12px] uppercase", row.status === 'Confirmed' ? "text-success" : "text-warning")}>
                          {row.status}
                        </span>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </tbody>
            </DataTable>
          </div>

          <div className="p-md border-t border-outline-variant flex justify-between items-center shrink-0">
            <span className="body-sm text-on-surface-variant">
              Showing 1–5 of 8,921,455 records
            </span>
            <Pagination 
              currentPage={currentPage} 
              totalPages={100} 
              onPageChange={setCurrentPage} 
            />
          </div>
        </Card>
      </div>
    </Layout>
  );
}
