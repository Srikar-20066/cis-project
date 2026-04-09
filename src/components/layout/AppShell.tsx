import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { useApp } from "@/src/context/AppContext";
import { Navigate } from "react-router-dom";

export function AppShell({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useApp();

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <div className="flex h-screen bg-[#F9FAFB] text-[#111827] font-sans overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto relative">
        <div className="max-w-7xl mx-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
