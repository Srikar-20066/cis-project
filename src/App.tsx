/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import { AppShell } from "./components/layout/AppShell";
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Sites from "./pages/Sites";
import Intelligence from "./pages/Intelligence";
import DiffViewer from "./pages/DiffViewer";
import Alerts from "./pages/Alerts";
import Reports from "./pages/Reports";
import Architecture from "./pages/Architecture";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />
          
          <Route path="/dashboard" element={<AppShell><Dashboard /></AppShell>} />
          <Route path="/sites" element={<AppShell><Sites /></AppShell>} />
          <Route path="/intelligence" element={<AppShell><Intelligence /></AppShell>} />
          <Route path="/diff" element={<AppShell><DiffViewer /></AppShell>} />
          <Route path="/alerts" element={<AppShell><Alerts /></AppShell>} />
          <Route path="/reports" element={<AppShell><Reports /></AppShell>} />
          <Route path="/architecture" element={<AppShell><Architecture /></AppShell>} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toaster />
      </Router>
    </AppProvider>
  );
}

