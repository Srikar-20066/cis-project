import { NavLink } from "react-router-dom";
import { 
  LayoutDashboard, 
  Globe, 
  Zap, 
  Bell, 
  BarChart3, 
  Settings, 
  LogOut,
  Cpu,
  Eye
} from "lucide-react";
import { useApp } from "@/src/context/AppContext";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: Globe, label: "Monitored Sites", path: "/sites" },
  { icon: Zap, label: "Intelligence", path: "/intelligence" },
  { icon: Bell, label: "Alerts", path: "/alerts" },
  { icon: BarChart3, label: "Reports", path: "/reports" },
  { icon: Cpu, label: "Architecture", path: "/architecture" },
];

export function Sidebar() {
  const { role, setRole, setIsAuthenticated } = useApp();

  return (
    <aside className="w-64 border-r border-[#E5E7EB] bg-white flex flex-col">
      <div className="p-6 flex items-center gap-2">
        <div className="w-8 h-8 bg-[#2563EB] rounded flex items-center justify-center">
          <Eye className="text-white w-5 h-5" />
        </div>
        <span className="font-bold text-xl tracking-tight">AeroSight</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                isActive 
                  ? "bg-[#F3F4F6] text-[#2563EB]" 
                  : "text-[#4B5563] hover:bg-[#F9FAFB] hover:text-[#111827]"
              )
            }
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        <div className="bg-[#F9FAFB] rounded-lg p-3 border border-[#E5E7EB]">
          <p className="text-[10px] uppercase tracking-wider font-bold text-[#6B7280] mb-2">Perspective</p>
          <div className="grid grid-cols-3 gap-1">
            {(["CEO", "CTO", "CXO"] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={cn(
                  "text-[10px] font-bold py-1 rounded transition-all",
                  role === r 
                    ? "bg-white shadow-sm text-[#2563EB] border border-[#E5E7EB]" 
                    : "text-[#9CA3AF] hover:text-[#4B5563]"
                )}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <Separator className="my-4" />
        
        <Button 
          variant="ghost" 
          className="w-full justify-start gap-3 text-[#4B5563] hover:text-red-600 hover:bg-red-50"
          onClick={() => setIsAuthenticated(false)}
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </Button>
      </div>
    </aside>
  );
}
