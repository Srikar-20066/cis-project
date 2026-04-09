import { motion } from "motion/react";
import { 
  FileText, 
  Download, 
  Share2, 
  Calendar,
  BarChart3,
  PieChart,
  Activity,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const reports = [
  { id: "1", title: "Monthly Competitive Landscape", date: "Apr 2026", type: "Executive", status: "Ready" },
  { id: "2", title: "Pricing Strategy Deep Dive", date: "Mar 2026", type: "Strategic", status: "Ready" },
  { id: "3", title: "Product Roadmap Analysis", date: "Mar 2026", type: "Technical", status: "Ready" },
  { id: "4", title: "Market Sentiment Report", date: "Feb 2026", type: "Executive", status: "Archived" },
];

export default function Reports() {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports & Insights</h1>
          <p className="text-[#6B7280] mt-1">High-fidelity intelligence for board-level decisions.</p>
        </div>
        <Button className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-none gap-2 text-xs font-bold uppercase tracking-wider">
          <FileText className="w-3 h-3" /> New Report
        </Button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-[#9CA3AF]">Recent Reports</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reports.map((report, i) => (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="border-[#E5E7EB] shadow-none rounded-none group hover:border-[#2563EB] transition-all">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div className="w-10 h-10 bg-[#F9FAFB] flex items-center justify-center border border-[#E5E7EB]">
                        <FileText className="w-5 h-5 text-[#2563EB]" />
                      </div>
                      <Badge variant="outline" className="rounded-none text-[10px] font-bold uppercase">{report.type}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <h3 className="font-bold text-lg mb-1 group-hover:text-[#2563EB] transition-colors">{report.title}</h3>
                    <p className="text-xs text-[#9CA3AF] font-medium flex items-center gap-1 mb-6">
                      <Calendar className="w-3 h-3" /> {report.date}
                    </p>
                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1 rounded-none text-[10px] font-bold uppercase tracking-wider h-9">
                        View
                      </Button>
                      <Button variant="outline" size="icon" className="rounded-none h-9 w-9">
                        <Download className="w-3 h-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <h2 className="text-xs font-bold uppercase tracking-widest text-[#9CA3AF]">Quick Metrics</h2>
          <div className="space-y-4">
            <Card className="border-[#E5E7EB] shadow-none rounded-none">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-50 flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">Data Points</p>
                    <p className="text-xl font-bold">142,890</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-[#E5E7EB] shadow-none rounded-none">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-green-50 flex items-center justify-center">
                    <PieChart className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">Market Coverage</p>
                    <p className="text-xl font-bold">92%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-[#E5E7EB] shadow-none rounded-none">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-purple-50 flex items-center justify-center">
                    <Activity className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">Signal Accuracy</p>
                    <p className="text-xl font-bold">98.4%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="bg-[#111827] text-white p-8 space-y-4">
            <h3 className="font-bold text-lg">Custom Briefing</h3>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              Need a specific analysis for an upcoming board meeting? Our analysts can generate a custom briefing in under 2 hours.
            </p>
            <Button className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-none border-none h-12 font-bold uppercase tracking-wider">
              Request Briefing
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
