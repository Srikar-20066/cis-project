import { motion } from "motion/react";
import { 
  Cpu, 
  Database, 
  Globe, 
  Shield, 
  Zap, 
  ArrowRight,
  Server,
  Cloud
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Architecture() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">System Architecture</h1>
        <p className="text-[#6B7280] mt-1">Technical overview of the AeroSight surveillance engine.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="border-[#E5E7EB] shadow-none rounded-none h-full">
            <CardHeader className="border-b border-[#F3F4F6]">
              <CardTitle className="text-lg font-bold">Data Flow Diagram</CardTitle>
            </CardHeader>
            <CardContent className="p-12">
              <div className="flex flex-col items-center space-y-12">
                {/* Layer 1: Targets */}
                <div className="flex gap-8">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-24 h-24 border border-[#E5E7EB] flex flex-col items-center justify-center gap-2 bg-[#F9FAFB]">
                      <Globe className="w-6 h-6 text-[#9CA3AF]" />
                      <span className="text-[8px] font-bold uppercase tracking-wider">Target {i}</span>
                    </div>
                  ))}
                </div>

                <ArrowRight className="w-6 h-6 text-[#E5E7EB] rotate-90" />

                {/* Layer 2: Ingestion */}
                <div className="w-full max-w-md p-6 border-2 border-[#2563EB] bg-blue-50 flex flex-col items-center gap-4">
                  <div className="flex items-center gap-3">
                    <Server className="w-6 h-6 text-[#2563EB]" />
                    <span className="font-bold uppercase tracking-widest text-sm">Surveillance Engine</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 w-full">
                    <div className="p-3 bg-white border border-blue-100 text-[10px] font-bold uppercase text-center">Headless Scraper</div>
                    <div className="p-3 bg-white border border-blue-100 text-[10px] font-bold uppercase text-center">DOM Diffing</div>
                  </div>
                </div>

                <ArrowRight className="w-6 h-6 text-[#E5E7EB] rotate-90" />

                {/* Layer 3: Intelligence */}
                <div className="w-full max-w-md p-6 border-2 border-[#111827] bg-[#111827] text-white flex flex-col items-center gap-4">
                  <div className="flex items-center gap-3">
                    <Zap className="w-6 h-6 text-[#2563EB]" />
                    <span className="font-bold uppercase tracking-widest text-sm">AeroSight AI (Gemini)</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 w-full">
                    <div className="p-2 border border-[#374151] text-[8px] font-bold uppercase text-center">Impact Analysis</div>
                    <div className="p-2 border border-[#374151] text-[8px] font-bold uppercase text-center">Role Mapping</div>
                    <div className="p-2 border border-[#374151] text-[8px] font-bold uppercase text-center">Signal Extraction</div>
                  </div>
                </div>

                <ArrowRight className="w-6 h-6 text-[#E5E7EB] rotate-90" />

                {/* Layer 4: Storage & Delivery */}
                <div className="flex gap-8">
                  <div className="w-32 h-20 border border-[#E5E7EB] flex flex-col items-center justify-center gap-2 bg-white">
                    <Database className="w-5 h-5 text-[#9CA3AF]" />
                    <span className="text-[8px] font-bold uppercase tracking-wider">Vector DB</span>
                  </div>
                  <div className="w-32 h-20 border border-[#E5E7EB] flex flex-col items-center justify-center gap-2 bg-white">
                    <Cloud className="w-5 h-5 text-[#9CA3AF]" />
                    <span className="text-[8px] font-bold uppercase tracking-wider">API Gateway</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-[#E5E7EB] shadow-none rounded-none">
            <CardHeader>
              <CardTitle className="text-xs font-bold uppercase tracking-widest text-[#9CA3AF]">Tech Stack</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#F9FAFB] flex items-center justify-center border border-[#E5E7EB]">
                  <Cpu className="w-4 h-4 text-[#2563EB]" />
                </div>
                <div>
                  <p className="text-sm font-bold">Node.js / Express</p>
                  <p className="text-[10px] text-[#9CA3AF] uppercase font-bold">Backend Engine</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#F9FAFB] flex items-center justify-center border border-[#E5E7EB]">
                  <Zap className="w-4 h-4 text-[#2563EB]" />
                </div>
                <div>
                  <p className="text-sm font-bold">Gemini 3 Flash</p>
                  <p className="text-[10px] text-[#9CA3AF] uppercase font-bold">Intelligence Layer</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#F9FAFB] flex items-center justify-center border border-[#E5E7EB]">
                  <Shield className="w-4 h-4 text-[#2563EB]" />
                </div>
                <div>
                  <p className="text-sm font-bold">AES-256 Encryption</p>
                  <p className="text-[10px] text-[#9CA3AF] uppercase font-bold">Data Security</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="p-6 border border-[#E5E7EB] bg-[#F9FAFB] space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider">API Endpoints</h3>
            <div className="space-y-2 font-mono text-[10px]">
              <div className="flex justify-between p-2 bg-white border border-[#E5E7EB]">
                <span className="text-green-600 font-bold">GET</span>
                <span>/api/v1/signals</span>
              </div>
              <div className="flex justify-between p-2 bg-white border border-[#E5E7EB]">
                <span className="text-blue-600 font-bold">POST</span>
                <span>/api/v1/monitor</span>
              </div>
              <div className="flex justify-between p-2 bg-white border border-[#E5E7EB]">
                <span className="text-amber-600 font-bold">PATCH</span>
                <span>/api/v1/alerts</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
