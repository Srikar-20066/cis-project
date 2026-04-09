import { useState } from "react";
import { motion } from "motion/react";
import { 
  Zap, 
  Filter, 
  ArrowRight, 
  MessageSquare, 
  Share2,
  Bookmark,
  ChevronRight
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useApp } from "@/src/context/AppContext";
import { cn } from "@/lib/utils";

const feedData = [
  {
    id: "1",
    site: "Competitor Alpha",
    type: "Pricing",
    title: "Enterprise Tier Price Reduction",
    summary: "Alpha has reduced their 'Scale' plan from $499/mo to $399/mo. This aligns with their recent push for mid-market dominance.",
    impact: "High",
    date: "2h ago",
    roles: ["CEO", "CXO"]
  },
  {
    id: "2",
    site: "Competitor Beta",
    type: "Product",
    title: "New 'AI Insights' Feature Launch",
    summary: "Beta added a new dashboard module that uses LLMs to summarize user activity. Directly competes with our 'SmartView' feature.",
    impact: "High",
    date: "5h ago",
    roles: ["CTO", "CEO"]
  },
  {
    id: "3",
    site: "Competitor Gamma",
    type: "Technical",
    title: "Infrastructure Migration to AWS",
    summary: "Gamma's headers now show AWS CloudFront. Likely improving global latency for their APAC expansion.",
    impact: "Medium",
    date: "1d ago",
    roles: ["CTO"]
  },
  {
    id: "4",
    site: "Competitor Delta",
    type: "Marketing",
    title: "New Case Study: Fortune 500 Win",
    summary: "Delta published a deep dive on their implementation for a major retail bank. Highlights their security compliance.",
    impact: "Medium",
    date: "1d ago",
    roles: ["CXO", "CEO"]
  }
];

export default function Intelligence() {
  const { role } = useApp();
  const [filter, setFilter] = useState("all");

  const filteredFeed = feedData.filter(item => {
    if (filter === "all") return item.roles.includes(role);
    return item.roles.includes(role) && item.type.toLowerCase() === filter.toLowerCase();
  });

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Intelligence Feed</h1>
          <p className="text-[#6B7280] mt-1">Role-aware signals curated for {role} impact.</p>
        </div>
        <Button variant="outline" className="rounded-none gap-2 text-xs font-bold uppercase tracking-wider">
          <Filter className="w-3 h-3" /> Filter
        </Button>
      </header>

      <Tabs defaultValue="all" className="w-full" onValueChange={setFilter}>
        <TabsList className="bg-transparent border-b border-[#E5E7EB] w-full justify-start rounded-none h-auto p-0 gap-8">
          {["All", "Pricing", "Product", "Technical", "Marketing"].map((t) => (
            <TabsTrigger 
              key={t} 
              value={t.toLowerCase()}
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#2563EB] data-[state=active]:bg-transparent px-0 py-3 text-xs font-bold uppercase tracking-wider text-[#9CA3AF] data-[state=active]:text-[#111827]"
            >
              {t}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="space-y-6">
        {filteredFeed.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="border-[#E5E7EB] shadow-none rounded-none overflow-hidden group">
              <CardContent className="p-0 flex">
                <div className={cn(
                  "w-1.5 shrink-0",
                  item.impact === "High" ? "bg-red-500" : "bg-blue-500"
                )} />
                <div className="p-6 flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#2563EB]">{item.site}</span>
                        <span className="text-[10px] text-[#9CA3AF]">•</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#6B7280]">{item.type}</span>
                      </div>
                      <h2 className="text-xl font-bold group-hover:text-[#2563EB] transition-colors cursor-pointer">{item.title}</h2>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">{item.date}</span>
                  </div>
                  
                  <p className="text-[#4B5563] leading-relaxed mb-6">
                    {item.summary}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" className="h-8 px-2 rounded-none text-[#6B7280] hover:text-[#111827] gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5" /> <span className="text-[10px] font-bold uppercase">Discuss</span>
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 px-2 rounded-none text-[#6B7280] hover:text-[#111827] gap-1.5">
                        <Share2 className="w-3.5 h-3.5" /> <span className="text-[10px] font-bold uppercase">Share</span>
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 px-2 rounded-none text-[#6B7280] hover:text-[#111827] gap-1.5">
                        <Bookmark className="w-3.5 h-3.5" /> <span className="text-[10px] font-bold uppercase">Save</span>
                      </Button>
                    </div>
                    <Button variant="link" className="text-[#2563EB] p-0 h-auto text-[10px] font-bold uppercase tracking-wider gap-1">
                      Deep Dive <ChevronRight className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
