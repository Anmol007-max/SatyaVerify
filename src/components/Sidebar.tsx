import { NavLink } from "react-router-dom";
import { cn } from "../lib/utils";

const NAV_ITEMS = [
  { path: "/dashboard", icon: "dashboard", label: "Dashboard" },
  { path: "/analyze", icon: "biotech", label: "Analyze Media" },
  { path: "/verification", icon: "verified", label: "Verification" },
  { path: "/vault", icon: "inventory_2", label: "Evidence Vault" },
  { path: "/provenance", icon: "history_edu", label: "Provenance" },
  { path: "/reports", icon: "description", label: "Reports" },
  { path: "/blockchain", icon: "receipt_long", label: "Blockchain Records" },
];

export function Sidebar() {
  return (
    <div className="w-[248px] flex-shrink-0 bg-surface-container-low h-screen flex flex-col border-r border-outline-variant hidden md:flex sticky top-0">
      <div className="p-lg flex flex-col items-center border-b border-outline-variant/50">
        <div className="w-[48px] h-[48px] rounded-lg bg-primary-container flex items-center justify-center mb-md">
          <span className="material-symbols-outlined text-on-primary-container text-[24px]">fingerprint</span>
        </div>
        <h1 className="headline-sm text-primary uppercase tracking-widest text-center">SATYAVERIFY</h1>
        <p className="label-md text-on-surface-variant text-center mt-[4px]">Forensics & Provenance</p>
      </div>

      <div className="flex-1 overflow-y-auto py-md px-sm flex flex-col gap-sm">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-md px-md py-sm rounded-lg label-md transition-colors relative",
              isActive 
                ? "bg-surface-container-high text-primary" 
                : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
            )}
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-primary rounded-l-lg" />
                )}
                <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                {item.label}
              </>
            )}
          </NavLink>
        ))}
      </div>

      <div className="p-sm border-t border-outline-variant">
        <button className="w-full flex items-center gap-md px-md py-sm rounded-lg label-md text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors">
          <span className="material-symbols-outlined text-[20px]">settings</span>
          SETTINGS
        </button>
      </div>
    </div>
  );
}
