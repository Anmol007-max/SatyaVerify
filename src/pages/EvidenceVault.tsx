import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "../components/Layout";
import { Card } from "../components/Card";
import { DataTable, TableHead, TableHeader, TableRow, TableCell } from "../components/DataTable";
import { StatusBadge } from "../components/StatusBadge";
import { TrustScoreBar } from "../components/TrustScoreBar";
import { FilterTabs } from "../components/FilterTabs";
import { Pagination } from "../components/Pagination";
import { getFileTypeIcon } from "../lib/utils";
import { mockVaultRecords } from "../data/mockData";

export function EvidenceVault() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const filters = [
    { id: "all", label: "All" },
    { id: "verified", label: "Verified", color: "bg-success" },
    { id: "suspicious", label: "Suspicious", color: "bg-warning" },
    { id: "manipulated", label: "Manipulated", color: "bg-danger" }
  ];

  const filteredData = mockVaultRecords.filter(row => {
    if (activeFilter === "all") return true;
    return row.integrity.toLowerCase() === activeFilter;
  });

  return (
    <Layout searchPlaceholder="Search vault, hash, or owner...">
      <div className="p-xl max-w-[1600px] mx-auto flex flex-col h-[calc(100vh-72px)]">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-lg gap-md shrink-0">
          <div>
            <h1 className="headline-lg text-on-surface mb-xs">Evidence Vault</h1>
            <p className="body-md text-on-surface-variant">Searchable repository of all analyzed media assets, provenance records, and hashes.</p>
          </div>
          
          <div className="flex gap-md">
            <button className="flex items-center gap-xs px-md py-sm rounded border border-outline-variant text-on-surface hover:bg-surface-variant transition-colors label-md">
              <span className="material-symbols-outlined text-[18px]">download</span>
              EXPORT LOG
            </button>
            <button 
              className="flex items-center gap-xs px-md py-sm rounded bg-primary text-on-primary hover:bg-primary-container transition-colors label-md"
              onClick={() => navigate('/analyze')}
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
              INGEST MEDIA
            </button>
          </div>
        </div>

        <Card className="flex-1 flex flex-col overflow-hidden min-h-0" noPadding>
          <div className="p-md border-b border-outline-variant flex flex-col sm:flex-row justify-between gap-md shrink-0">
            <FilterTabs 
              tabs={filters} 
              activeTab={activeFilter} 
              onChange={setActiveFilter} 
            />
            
            <div className="flex items-center gap-sm bg-surface-container-low border border-outline-variant rounded-lg px-md py-[6px]">
              <span className="body-sm text-on-surface-variant">Media Type:</span>
              <select className="bg-transparent border-none outline-none body-sm text-on-surface cursor-pointer">
                <option>All</option>
                <option>Image</option>
                <option>Video</option>
                <option>Audio</option>
                <option>Document</option>
              </select>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            <DataTable>
              <TableHead>
                <TableRow>
                  <TableHeader>Evidence ID</TableHeader>
                  <TableHeader>Filename</TableHeader>
                  <TableHeader>Type</TableHeader>
                  <TableHeader>Reg. Date</TableHeader>
                  <TableHeader>Trust Score</TableHeader>
                  <TableHeader>Integrity</TableHeader>
                  <TableHeader>Owner</TableHeader>
                  <TableHeader className="text-right">Actions</TableHeader>
                </TableRow>
              </TableHead>
              <tbody>
                {filteredData.map((row) => (
                  <TableRow key={row.id} onClick={() => navigate(`/analysis/${row.id}`)}>
                    <TableCell className="code-md text-primary">{row.id}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-sm">
                        <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                          {getFileTypeIcon(row.type)}
                        </span>
                        {row.filename}
                      </div>
                    </TableCell>
                    <TableCell>{row.type}</TableCell>
                    <TableCell className="code-md">{row.regDate}</TableCell>
                    <TableCell>
                      <TrustScoreBar score={row.trustScore} />
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={row.integrity} />
                    </TableCell>
                    <TableCell className="text-on-surface-variant">{row.owner}</TableCell>
                    <TableCell className="text-right">
                      <button className="p-[4px] rounded text-on-surface-variant hover:bg-surface-variant transition-colors" onClick={(e) => { e.stopPropagation(); navigate(`/analysis/${row.id}`); }}>
                        <span className="material-symbols-outlined text-[20px]">visibility</span>
                      </button>
                      <button className="p-[4px] rounded text-on-surface-variant hover:bg-surface-variant transition-colors ml-xs" onClick={(e) => e.stopPropagation()}>
                        <span className="material-symbols-outlined text-[20px]">more_vert</span>
                      </button>
                    </TableCell>
                  </TableRow>
                ))}
              </tbody>
            </DataTable>
          </div>

          <div className="p-md border-t border-outline-variant flex justify-between items-center shrink-0">
            <span className="body-sm text-on-surface-variant">
              Showing 1–{filteredData.length} of 1,248 records
            </span>
            <Pagination 
              currentPage={currentPage} 
              totalPages={12} 
              onPageChange={setCurrentPage} 
            />
          </div>
        </Card>
      </div>
    </Layout>
  );
}
