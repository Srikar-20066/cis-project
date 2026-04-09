import { motion } from "motion/react";
import { 
  Bell, 
  AlertTriangle, 
  Info, 
  CheckCircle2, 
  MoreHorizontal,
  Settings2,
  Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const alerts = [
  {
    id: "1",
    type: "critical",
    title: "Competitor Alpha: Pricing Change",
    description: "Enterprise tier reduced by 20%. Immediate action recommended.",
    time: "12m ago",
    status: "unread"
  },
  {
    id: "2",
    type: "warning",
    title: "Competitor Beta: New Feature",
    description: "Detected new 'Analytics Pro' module on their main landing page.",
    time: "2h ago",
    status: "read"
  },
  {
    id: "3",
    type: "info",
    title: "System Update",
    description: "Surveillance engine updated to v2.4. Improved detection for SPA sites.",
    time: "5h ago",
    status: "read"
  },
  {
    id: "4",
    type: "critical",
    title: "Competitor Gamma: Outage Detected",
    description: "Gamma's checkout page is currently returning 500 errors.",
    time: "1d ago",
    status: "read"
  }
];

export default function Alerts() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Signals & Alerts</h1>
          <p className="text-[#6B7280] mt-1">Real-time notifications from your surveillance network.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="rounded-none gap-2 text-xs font-bold uppercase tracking-wider">
            <Settings2 className="w-3 h-3" /> Alert Rules
          </Button>
          <Button className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-none gap-2 text-xs font-bold uppercase tracking-wider">
            <Plus className="w-3 h-3" /> New Rule
          </Button>
        </div>
      </header>

      <div className="space-y-4">
        {alerts.map((alert, i) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className={cn(
              "border-[#E5E7EB] shadow-none rounded-none group hover:border-[#2563EB] transition-all",
              alert.status === "unread" ? "bg-[#F9FAFB] border-l-4 border-l-[#2563EB]" : "bg-white"
            )}>
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div className={cn(
                    "w-10 h-10 shrink-0 flex items-center justify-center rounded-none",
                    alert.type === "critical" ? "bg-red-50 text-red-600" : 
                    alert.type === "warning" ? "bg-amber-50 text-amber-600" : 
                    "bg-blue-50 text-blue-600"
                  )}>
                    {alert.type === "critical" ? <AlertTriangle className="w-5 h-5" /> : 
                     alert.type === "warning" ? <AlertTriangle className="w-5 h-5" /> : 
                     <Info className="w-5 h-5" />}
                  </div>
                  
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-start">
                      <h3 className={cn(
                        "font-bold text-lg",
                        alert.status === "unread" ? "text-[#111827]" : "text-[#4B5563]"
                      )}>
                        {alert.title}
                      </h3>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">{alert.time}</span>
                    </div>
                    <p className="text-sm text-[#6B7280] leading-relaxed">
                      {alert.description}
                    </p>
                    
                    <div className="pt-4 flex items-center justify-between">
                      <div className="flex gap-4">
                        <button className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB] hover:underline">View Details</button>
                        <button className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280] hover:underline">Acknowledge</button>
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-none opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="pt-8 flex justify-center">
        <Button variant="ghost" className="text-xs font-bold uppercase tracking-wider text-[#9CA3AF] hover:text-[#111827]">
          Load Older Alerts
        </Button>
      </div>
    </div>
  );
}
