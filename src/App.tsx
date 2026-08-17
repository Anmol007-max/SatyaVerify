import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Dashboard } from "./pages/Dashboard";
import { AnalyzeMedia } from "./pages/AnalyzeMedia";
import { ForensicAnalysisReport } from "./pages/ForensicAnalysisReport";
import { EvidenceVault } from "./pages/EvidenceVault";
import { BlockchainRecords } from "./pages/BlockchainRecords";
import { Verification, Provenance, Reports } from "./pages/StubPages";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/analyze" element={<AnalyzeMedia />} />
        <Route path="/analysis/:id" element={<ForensicAnalysisReport />} />
        <Route path="/vault" element={<EvidenceVault />} />
        <Route path="/blockchain" element={<BlockchainRecords />} />
        <Route path="/verification" element={<Verification />} />
        <Route path="/provenance" element={<Provenance />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
