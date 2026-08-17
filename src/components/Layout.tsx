import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

interface LayoutProps {
  children: ReactNode;
  topbarVariant?: 'search' | 'eyebrow';
  searchPlaceholder?: string;
  eyebrowText?: string;
}

export function Layout({ children, topbarVariant, searchPlaceholder, eyebrowText }: LayoutProps) {
  const location = useLocation();

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col h-full min-w-0">
        <TopBar variant={topbarVariant} searchPlaceholder={searchPlaceholder} eyebrowText={eyebrowText} />
        <main className="flex-1 overflow-y-auto">
          <div key={location.pathname} className="animate-page-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

