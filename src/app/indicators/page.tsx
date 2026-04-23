"use client";

import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/SupportSections";
import { IndicatorList } from "@/components/sections/IndicatorList";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function IndicatorsPage() {
  return (
    <main className="min-h-screen bg-background flex flex-col font-sans selection:bg-white/10 selection:text-white">
      <Navbar />
      
      {/* Institutional Hero for Indicators */}
      <section className="relative pt-40 pb-32 bg-background border-b border-white/5 overflow-hidden flex flex-col items-center">
        <div className="absolute inset-0 bg-linear-to-b from-white/5 to-transparent opacity-20 pointer-events-none" />
        <div className="relative z-10 text-center px-6 max-w-7xl mx-auto flex flex-col items-center">
           <div className="mb-8 px-4 py-1 border border-white/10 rounded-full bg-white/5">
             <span className="text-[10px] font-bold text-gray-500 tracking-wide uppercase">Technical Stack • Analytical Mastery</span>
           </div>
           <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-8 leading-none">
             Indicators MT5
           </h1>
           <p className="text-gray-400 text-lg md:text-xl max-w-3xl font-medium tracking-tight leading-relaxed mb-24">
             Premium technical analysis tools and management panels designed for professional execution in any market condition.
           </p>
           
           <IndicatorList />

           <div className="mt-24 border border-white/5 bg-white/[0.02] p-12 lg:p-16 rounded-xl text-center max-w-4xl mx-auto shadow-2xl relative group">
              <div className="absolute inset-0 bg-white/[0.01] opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                 <h2 className="text-3xl font-bold text-white mb-6 tracking-tighter uppercase">Need a Custom Solution?</h2>
                 <p className="text-gray-500 text-base mb-10 max-w-lg mx-auto leading-relaxed font-medium">
                   We offer customized technical indicator development for institutional clients and prop firm traders globally.
                 </p>
                 <a 
                    href="https://wa.me/6289605508308?text=Hi, I'm looking for a custom technical solution."
                    target="_blank"
                    className={cn(buttonVariants({ variant: "default" }), "bg-white text-black font-bold rounded-md px-16 h-14 text-sm inline-flex items-center justify-center border-none shadow-xl active:scale-95 transition-all")}
                 >
                    Consult Specialist
                 </a>
              </div>
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
