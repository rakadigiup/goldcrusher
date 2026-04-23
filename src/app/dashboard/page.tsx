import { Navbar } from "@/components/sections/Navbar";
import { TerminalDashboard } from "@/components/sections/TerminalDashboard";
import { Footer } from "@/components/sections/SupportSections";
import { Cpu, Shield, TrendingUp, Zap } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "GoldCrusher Screen | Institutional Gold Intelligence",
  description: "Real-time metrics and institutional synchronization status for the GoldCrusher ecosystem.",
};

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-background flex flex-col font-sans overflow-x-hidden selection:bg-white/10 selection:text-white">
      <Navbar />
      
      {/* Dashboard Hero - Standardized Typography */}
      <section className="relative pt-40 pb-32 bg-background border-b border-white/5 overflow-hidden flex flex-col items-center">
        <div className="absolute inset-0 bg-linear-to-b from-white/5 to-transparent opacity-20 pointer-events-none" />
        
        <div className="relative z-10 text-center px-6 max-w-7xl mx-auto flex flex-col items-center mb-24">
          <div className="mb-8 px-4 py-1 border border-white/10 rounded-full bg-white/5">
            <span className="text-[10px] font-bold text-gray-400 tracking-wide uppercase">Institutional Status • v6.20 Core</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-8 leading-none">
            Monitor Screen
          </h1>

          <p className="text-gray-400 text-lg md:text-xl mb-16 max-w-3xl font-medium tracking-tight leading-relaxed">
            Real-time synchronization with London Spot Gold nodes. Proprietary execution environment for professional portfolio management and active risk intelligence.
          </p>

          {/* Key Features Block - Standardized Typography */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto px-6 w-full">
            {[
              { label: "Execution Time", val: "0.1ms", desc: "Ultra-low Latency", icon: Zap },
              { label: "Accuracy Rate", val: "99.7%", desc: "Neural Core", icon: TrendingUp },
              { label: "Fixed SL", val: "$3.50", desc: "Absolute Protection", icon: Shield },
              { label: "MetaTrader", val: "MT5", desc: "Industry Standard", icon: Cpu }
            ].map((item) => (
              <div
                key={item.label}
                className="text-left group cursor-default"
              >
                 <div className="w-10 h-10 rounded-md bg-white/5 backdrop-blur-md flex items-center justify-center mb-6 border border-white/5 group-hover:bg-white transition-all group-hover:scale-105">
                    <item.icon className="w-4 h-4 text-gray-100 group-hover:text-black" />
                 </div>
                 <div className="text-[10px] text-gray-500 font-bold mb-1 uppercase tracking-widest">{item.label}</div>
                 <div className="text-3xl font-black text-white mb-1 transition-colors tracking-tighter">{item.val}</div>
                 <div className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Terminal Container - High Impact Shadow */}
        <div className="w-full max-w-7xl px-6 relative z-10">
           <div className="w-full aspect-video rounded-xl overflow-hidden border border-white/10 shadow-[0_0_80px_rgba(255,255,255,0.03)] bg-black">
              <TerminalDashboard />
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
