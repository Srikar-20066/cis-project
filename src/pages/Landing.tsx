import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Eye, Shield, Zap, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Landing() {
  return (
    <div className="min-h-screen bg-white text-[#111827] font-sans selection:bg-[#2563EB] selection:text-white">
      {/* Nav */}
      <nav className="max-w-7xl mx-auto px-6 py-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#2563EB] rounded flex items-center justify-center">
            <Eye className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight">AeroSight</span>
        </div>
        <div className="flex items-center gap-8">
          <Link to="/auth" className="text-sm font-medium text-[#4B5563] hover:text-[#111827]">Login</Link>
          <Button asChild className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-none px-6">
            <Link to="/auth?mode=signup">Get Started</Link>
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-32">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB] mb-6 block">
              Strategic Website Intelligence
            </span>
            <h1 className="text-[clamp(3rem,8vw,5.5rem)] font-bold leading-[0.9] tracking-tight mb-8">
              See the Market <br />
              <span className="text-[#9CA3AF]">Before It Moves.</span>
            </h1>
            <p className="text-xl text-[#4B5563] leading-relaxed mb-10 max-w-xl">
              AeroSight detects meaningful competitor changes and translates them into strategic business impact. Built for leaders who demand clarity.
            </p>
            <div className="flex gap-4">
              <Button asChild size="lg" className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-none px-8 h-14 text-base font-medium">
                <Link to="/dashboard" className="flex items-center gap-2">
                  View Demo <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="rounded-none border-[#E5E7EB] px-8 h-14 text-base font-medium">
                Book a Briefing
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-[#F9FAFB] border-y border-[#E5E7EB] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <div className="w-12 h-12 bg-white border border-[#E5E7EB] flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-[#2563EB]" />
              </div>
              <h3 className="text-lg font-bold mb-3">Competitor Surveillance</h3>
              <p className="text-[#6B7280] leading-relaxed">
                Automated monitoring of pricing, product launches, and messaging shifts across your entire competitive landscape.
              </p>
            </div>
            <div>
              <div className="w-12 h-12 bg-white border border-[#E5E7EB] flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-[#2563EB]" />
              </div>
              <h3 className="text-lg font-bold mb-3">Impact Translation</h3>
              <p className="text-[#6B7280] leading-relaxed">
                Our AI doesn't just show you what changed; it tells you why it matters for your specific business goals.
              </p>
            </div>
            <div>
              <div className="w-12 h-12 bg-white border border-[#E5E7EB] flex items-center justify-center mb-6">
                <BarChart3 className="w-6 h-6 text-[#2563EB]" />
              </div>
              <h3 className="text-lg font-bold mb-3">Executive Reporting</h3>
              <p className="text-[#6B7280] leading-relaxed">
                High-fidelity reports designed for boardrooms, focusing on trends, patterns, and actionable signals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-[#E5E7EB] mt-24 flex justify-between items-center text-sm text-[#9CA3AF]">
        <div>© 2026 AeroSight Intelligence. All rights reserved.</div>
        <div className="flex gap-8">
          <a href="#" className="hover:text-[#111827]">Privacy</a>
          <a href="#" className="hover:text-[#111827]">Terms</a>
          <a href="#" className="hover:text-[#111827]">Security</a>
        </div>
      </footer>
    </div>
  );
}
