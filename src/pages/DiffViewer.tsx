import { useState } from "react";
import { motion } from "motion/react";
import { 
  Split, 
  Focus, 
  Zap, 
  ArrowLeft, 
  ChevronLeft, 
  ChevronRight,
  Maximize2,
  Download
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

export default function DiffViewer() {
  const [viewMode, setViewMode] = useState<"split" | "focus">("split");

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col space-y-6">
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="rounded-none">
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#2563EB]">Competitor Alpha</span>
              <span className="text-[10px] text-[#9CA3AF]">•</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#6B7280]">Pricing Page</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Enterprise Tier Update</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex bg-white border border-[#E5E7EB] p-1">
            <Button 
              variant={viewMode === "split" ? "secondary" : "ghost"} 
              size="sm" 
              className="rounded-none h-8 text-[10px] font-bold uppercase tracking-wider"
              onClick={() => setViewMode("split")}
            >
              <Split className="w-3 h-3 mr-2" /> Split
            </Button>
            <Button 
              variant={viewMode === "focus" ? "secondary" : "ghost"} 
              size="sm" 
              className="rounded-none h-8 text-[10px] font-bold uppercase tracking-wider"
              onClick={() => setViewMode("focus")}
            >
              <Focus className="w-3 h-3 mr-2" /> Focus
            </Button>
          </div>
          <Button variant="outline" size="icon" className="rounded-none h-10 w-10">
            <Download className="w-4 h-4" />
          </Button>
        </div>
      </header>

      <div className="flex-1 flex gap-6 overflow-hidden">
        {/* Main Diff Area */}
        <div className="flex-1 bg-white border border-[#E5E7EB] flex flex-col overflow-hidden">
          <div className="grid grid-cols-2 border-b border-[#F3F4F6] bg-[#F9FAFB]">
            <div className="p-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] border-r border-[#E5E7EB]">
              Previous Version (Mar 24, 10:00 AM)
            </div>
            <div className="p-3 text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
              Current Version (Mar 24, 02:30 PM)
            </div>
          </div>
          
          <ScrollArea className="flex-1">
            <div className="p-8 font-mono text-sm leading-relaxed space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4 opacity-50">
                  <div className="h-4 bg-gray-100 w-3/4"></div>
                  <div className="h-4 bg-gray-100 w-full"></div>
                  <div className="h-4 bg-gray-100 w-5/6"></div>
                  <div className="p-4 bg-red-50 border border-red-100 text-red-700">
                    $499 / month
                  </div>
                  <div className="h-4 bg-gray-100 w-full"></div>
                </div>
                <div className="space-y-4">
                  <div className="h-4 bg-gray-100 w-3/4"></div>
                  <div className="h-4 bg-gray-100 w-full"></div>
                  <div className="h-4 bg-gray-100 w-5/6"></div>
                  <div className="p-4 bg-green-50 border border-green-100 text-green-700 font-bold">
                    $399 / month
                  </div>
                  <div className="h-4 bg-gray-100 w-full"></div>
                </div>
              </div>

              <Separator className="my-8" />

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4 opacity-50">
                  <div className="h-4 bg-gray-100 w-full"></div>
                  <div className="h-4 bg-gray-100 w-2/3"></div>
                  <div className="p-4 bg-gray-50 border border-gray-200">
                    Standard Support
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="h-4 bg-gray-100 w-full"></div>
                  <div className="h-4 bg-gray-100 w-2/3"></div>
                  <div className="p-4 bg-green-50 border border-green-100 text-green-700 font-bold">
                    24/7 Priority Support + Dedicated Manager
                  </div>
                </div>
              </div>
            </div>
          </ScrollArea>
        </div>

        {/* Intelligence Sidebar */}
        <div className="w-80 space-y-6">
          <div className="bg-[#111827] text-white p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#2563EB]">
              <Zap className="w-4 h-4 fill-current" />
              <span className="text-[10px] font-bold uppercase tracking-widest">AI Insight</span>
            </div>
            <h3 className="font-bold text-lg">Strategic Pivot Detected</h3>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              Alpha is aggressively targeting the mid-market segment. By reducing the price and increasing support, they are directly challenging our "Pro" tier value proposition.
            </p>
            <div className="pt-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#4B5563] mb-2">Recommended Action</p>
              <p className="text-sm">Review retention offers for customers in the $300-500 MRR bracket.</p>
            </div>
          </div>

          <div className="bg-white border border-[#E5E7EB] p-6 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">Change Metadata</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-[#9CA3AF]">Type</span>
                <span className="font-medium">Pricing</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#9CA3AF]">Impact</span>
                <Badge className="bg-red-100 text-red-700 rounded-none text-[10px] uppercase font-bold">High</Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#9CA3AF]">Confidence</span>
                <span className="font-medium">98%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
