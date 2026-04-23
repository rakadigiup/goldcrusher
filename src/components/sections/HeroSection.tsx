"use client";

import { Cpu, Shield, TrendingUp, Zap, ChevronDown, MoveRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative min-h-[105vh] bg-background border-b border-white/5 overflow-hidden flex flex-col items-center justify-center pt-32 pb-12">
      {/* Basic Background Layers */}
      <div className="absolute inset-0 bg-linear-to-b from-white/5 to-transparent opacity-20 pointer-events-none" />

      {/* Hero Content Area */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto flex flex-col items-center">
        <div
          className="mb-10 px-4 py-1.5 border border-white/10 rounded-full bg-white/5"
        >
          <span className="text-[10px] font-bold text-gray-400">Institutional MT5 Solutions • v6.2</span>
        </div>

        <h1
          className="text-5xl md:text-8xl font-bold tracking-tighter text-white mb-8 leading-none"
        >
          GoldCrusher
        </h1>

        <h2
          className="text-lg md:text-3xl font-medium text-gray-400 mt-2 mb-10 tracking-tight max-w-4xl leading-tight font-sans px-4"
        >
          Experience a professional approach to the XAUUSD market with automated precision and secured risk protocols.
        </h2>

        <p
          className="text-gray-500 text-xs md:text-lg mb-16 max-w-3xl font-medium tracking-wide leading-relaxed px-6"
        >
          Engineering high-fidelity algorithms since 2012. Our systems are built for long-term stability and absolute execution accuracy.
        </p>

        {/* Global CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-32 w-full px-6"
        >
          <a
            href={`https://wa.me/6289605508308?text=${encodeURIComponent("Hi, I'm interested in purchasing GoldCrusher V6 - $119. Please provide more details.")}`}
            target="_blank"
            className={cn(
              buttonVariants({ variant: "default" }),
              "w-full sm:w-64 h-14 bg-linear-to-r from-white to-gray-200 text-black hover:from-gray-100 hover:to-gray-300 transition-all text-sm font-bold rounded-md shadow-[0_0_30px_rgba(255,255,255,0.1)] flex items-center justify-center border-none font-sans"
            )}
          >
            Start Your Journey
          </a>
          <Link
            href="/blog"
            className={cn(
               buttonVariants({ variant: "outline" }),
               "w-full sm:w-64 h-14 border border-white/10 text-gray-400 font-bold rounded-md hover:bg-white/5 hover:text-white transition-all text-sm backdrop-blur-3xl group flex items-center justify-center"
            )}
          >
            Documentation <MoveRight className="w-4 h-4 ml-3 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Key Features Block */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto px-6 w-full pt-16">
          {[
            { label: "Internal Architecture", val: "Neural", desc: "Core v7.0 Ready", icon: Zap },
            { label: "Accuracy Rate", val: "99.7%", desc: "Neural Core", icon: TrendingUp },
            { label: "Fixed SL", val: "$3.50", desc: "Risk Protocol Locked", icon: Shield },
            { label: "MetaTrader", val: "MT5", desc: "Industry Standard", icon: Cpu }
          ].map((item) => (
            <div
              key={item.label}
              className="text-left group cursor-default"
            >
              <div className="w-10 h-10 rounded-lg bg-white/5 backdrop-blur-md flex items-center justify-center mb-6 border border-white/5 group-hover:bg-white transition-all">
                <item.icon className="w-5 h-5 text-gray-100 group-hover:text-black" />
              </div>
              <div className="text-[10px] text-gray-500 font-bold mb-1">{item.label}</div>
              <div className="text-3xl font-black text-white mb-1 transition-colors tracking-tight">{item.val}</div>
              <div className="text-[10px] text-gray-600 font-bold">{item.desc}</div>
            </div>
          ))}
        </div>

        {/* Scroll Assist Icon */}
        <div className="mt-24 opacity-20">
          <ChevronDown className="w-5 h-5 text-white" />
        </div>
      </div>
    </section>
  );
}
