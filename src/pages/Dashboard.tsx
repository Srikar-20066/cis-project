import { motion } from "motion/react";
import { 
  TrendingUp, 
  TrendingDown, 
  AlertCircle, 
  Globe, 
  Zap, 
  ArrowUpRight,
  Clock
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useApp } from "@/src/context/AppContext";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const { role } = useApp();

  const stats = [
    { label: "Monitored Sites", value: "12", icon: Globe, trend: "+2 this month" },
    { label: "Critical Changes", value: "4", icon: AlertCircle, trend: "High priority", color: "text-red-600" },
    { label: "Market Signals", value: "28", icon: Zap, trend: "+12% vs last week" },
    { label: "Avg Response Time", value: "4.2h", icon: Clock, trend: "-1.5h improvement" },
  ];

  const insights = {
    CEO: [
      { title: "Competitor Alpha Pricing Shift", impact: "High", description: "Alpha reduced subscription costs by 15% for enterprise tier. Potential market share threat." },
      { title: "Beta Expansion into APAC", impact: "Medium", description: "New localized landing pages detected for Japan and Singapore markets." },
    ],
    CTO: [
      { title: "New API Version Detected", impact: "High", description: "Competitor Gamma released v3 of their public API with GraphQL support." },
      { title: "Tech Stack Migration", impact: "Low", description: "Delta moved from React to Next.js, improving their LCP by 40%." },
    ],
    CXO: [
      { title: "Customer Support Revamp", impact: "Medium", description: "New AI-driven support widget detected on competitor sites. Improving self-service." },
      { title: "Brand Identity Update", impact: "Low", description: "Competitor Epsilon updated their color palette and typography for a premium feel." },
    ],
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Executive Summary</h1>
          <p className="text-[#6B7280] mt-1">Strategic overview for {role} perspective.</p>
        </div>
        <div className="text-right">
          <p className="text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">Last updated</p>
          <p className="text-sm font-medium">Today, 09:42 AM</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="border-[#E5E7EB] shadow-none rounded-none">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                  {stat.label}
                </CardTitle>
                <stat.icon className="w-4 h-4 text-[#9CA3AF]" />
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${stat.color || ""}`}>{stat.value}</div>
                <p className="text-[10px] text-[#9CA3AF] mt-1 font-medium">{stat.trend}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-[#E5E7EB] shadow-none rounded-none">
          <CardHeader className="border-b border-[#F3F4F6]">
            <div className="flex justify-between items-center">
              <CardTitle className="text-lg font-bold">Priority Signals</CardTitle>
              <Badge variant="outline" className="rounded-none font-bold text-[10px] uppercase">Role: {role}</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-[#F3F4F6]">
              {insights[role].map((insight, i) => (
                <div key={i} className="p-6 hover:bg-[#F9FAFB] transition-colors group cursor-pointer">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-[#111827] group-hover:text-[#2563EB] transition-colors">{insight.title}</h3>
                    <Badge className={cn(
                      "rounded-none text-[10px] uppercase font-bold",
                      insight.impact === "High" ? "bg-red-100 text-red-700 hover:bg-red-100" : 
                      insight.impact === "Medium" ? "bg-amber-100 text-amber-700 hover:bg-amber-100" : 
                      "bg-blue-100 text-blue-700 hover:bg-blue-100"
                    )}>
                      {insight.impact} Impact
                    </Badge>
                  </div>
                  <p className="text-sm text-[#6B7280] leading-relaxed mb-4">
                    {insight.description}
                  </p>
                  <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 2h ago</span>
                    <span className="flex items-center gap-1 text-[#2563EB] cursor-pointer hover:underline">View Analysis <ArrowUpRight className="w-3 h-3" /></span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-8">
          <Card className="border-[#E5E7EB] shadow-none rounded-none">
            <CardHeader className="border-b border-[#F3F4F6]">
              <CardTitle className="text-lg font-bold">Market Sentiment</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider mb-2">
                    <span>Aggressive</span>
                    <span className="text-[#2563EB]">65%</span>
                  </div>
                  <div className="h-1 bg-[#F3F4F6] w-full">
                    <div className="h-full bg-[#2563EB]" style={{ width: "65%" }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider mb-2">
                    <span>Defensive</span>
                    <span className="text-[#9CA3AF]">35%</span>
                  </div>
                  <div className="h-1 bg-[#F3F4F6] w-full">
                    <div className="h-full bg-[#9CA3AF]" style={{ width: "35%" }}></div>
                  </div>
                </div>
              </div>
              <p className="text-xs text-[#6B7280] mt-6 leading-relaxed">
                Competitors are currently in an aggressive expansion phase, focusing on pricing and feature parity.
              </p>
            </CardContent>
          </Card>

          <Card className="border-[#E5E7EB] shadow-none rounded-none bg-[#111827] text-white">
            <CardHeader>
              <CardTitle className="text-lg font-bold">AeroSight AI</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-[#9CA3AF] leading-relaxed italic">
                "Based on recent activity, Competitor Alpha is likely preparing for a major Q3 product launch. Recommend reviewing their career page for new engineering hires in the APAC region."
              </p>
              <Button variant="outline" className="w-full mt-6 rounded-none border-[#374151] text-white hover:bg-[#1F2937] hover:text-white">
                Generate Full Report
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
