import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import { Eye, ArrowRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useApp } from "@/src/context/AppContext";

export default function Auth() {
  const [searchParams] = useSearchParams();
  const mode = searchParams.get("mode") || "login";
  const navigate = useNavigate();
  const { setIsAuthenticated } = useApp();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Mock auth
    setTimeout(() => {
      setIsAuthenticated(true);
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white font-sans">
      {/* Left side - Branding */}
      <div className="hidden md:flex md:w-1/2 bg-[#111827] p-12 flex-col justify-between text-white relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-12">
            <div className="w-8 h-8 bg-[#2563EB] rounded flex items-center justify-center">
              <Eye className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight">AeroSight</span>
          </div>
          
          <div className="max-w-md">
            <h1 className="text-5xl font-bold leading-tight mb-6">
              The intelligence layer for the modern executive.
            </h1>
            <p className="text-[#9CA3AF] text-lg leading-relaxed">
              Join 500+ leaders who use AeroSight to stay ahead of the competitive curve.
            </p>
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-sm text-[#4B5563]">© 2026 AeroSight Intelligence Platform</p>
        </div>

        {/* Abstract background elements */}
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[80%] h-[80%] border border-white rounded-full"></div>
          <div className="absolute top-[20%] right-[-20%] w-[80%] h-[80%] border border-white rounded-full"></div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm space-y-8"
        >
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">
              {mode === "login" ? "Welcome back" : "Create account"}
            </h2>
            <p className="text-[#6B7280]">
              {mode === "login" 
                ? "Enter your credentials to access your dashboard" 
                : "Start your 14-day free trial today"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wider">Email Address</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="name@company.com" 
                required 
                className="rounded-none border-[#E5E7EB] h-12"
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="password" className="text-xs font-bold uppercase tracking-wider">Password</Label>
                {mode === "login" && (
                  <a href="#" className="text-[10px] font-bold uppercase text-[#2563EB] hover:underline">Forgot?</a>
                )}
              </div>
              <Input 
                id="password" 
                type="password" 
                required 
                className="rounded-none border-[#E5E7EB] h-12"
              />
            </div>
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-none h-12 font-bold uppercase tracking-wider"
            >
              {loading ? "Authenticating..." : mode === "login" ? "Sign In" : "Create Account"}
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-[#E5E7EB]"></span>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-[#9CA3AF] font-bold">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="rounded-none h-12 font-bold uppercase tracking-wider gap-2">
              <Github className="w-4 h-4" /> Github
            </Button>
            <Button variant="outline" className="rounded-none h-12 font-bold uppercase tracking-wider gap-2">
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google
            </Button>
          </div>

          <p className="text-center text-sm text-[#6B7280]">
            {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
            <button 
              onClick={() => navigate(`/auth?mode=${mode === "login" ? "signup" : "login"}`)}
              className="font-bold text-[#2563EB] hover:underline"
            >
              {mode === "login" ? "Sign up" : "Log in"}
            </button>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
