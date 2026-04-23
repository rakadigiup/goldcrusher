"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Clock, Shield } from "lucide-react";

export function BloombergToolbar({ activePanel, setActivePanel, currentSymbol, command, setCommand, onCommand, onOrder }: { activePanel: number, setActivePanel: (p: number) => void, currentSymbol: string, command: string, setCommand: (c: string) => void, onCommand: (e: React.FormEvent) => void, onOrder: (type: "BUY" | "SELL") => void }) {
  return (
    <div className="bg-black border-b border-white/5 flex flex-col select-none">
      <div className="flex items-center px-1.5 py-1.5 gap-1.5">
        <div className="flex gap-1 mr-6">
          {/* Version buttons V1‑V6 */}
          {[
            { label: "V1", panel: 1, color: "bg-red-500" },
            { label: "V2", panel: 2, color: "bg-orange-500" },
            { label: "V3", panel: 3, color: "bg-yellow-500" },
            { label: "V4", panel: 4, color: "bg-green-500" },
            { label: "V5", panel: 5, color: "bg-blue-500" },
            { label: "V6", panel: 6, color: "bg-purple-500" },
            { label: "V7", panel: 7, color: "bg-cyan-500" },
          ].map((v) => (
            <button
              key={v.label}
              onClick={() => setActivePanel(v.panel)}
              className={cn(
                "px-3 py-1 text-[9px] font-black uppercase tracking-[0.2em] cursor-pointer transition-all",
                activePanel === v.panel ? `${v.color} text-white border-white` : "text-gray-600 bg-transparent border-white/5",
                "border border-white/5 hover:bg-white/5"
              )}
            >
              {v.label}
            </button>
          ))}
        </div>
        {/* Note: Only V5 (ArcLight) supports Multi‑Pair data streams */}
        <div className="flex-1 flex items-center bg-white/5 border border-white/5 h-[30px] px-3 gap-3 rounded-sm group focus-within:border-white/20">
           <span className="text-white font-black text-[9px] uppercase tracking-widest">{currentSymbol}</span>
           <span className="text-gray-700 text-[8px] font-black tracking-widest uppercase">Node_6.2</span>
           <form onSubmit={onCommand} className="flex-1 flex items-center gap-2">
              <input 
                type="text" 
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                className="bg-transparent border-none outline-none text-white font-black text-[10px] placeholder:text-gray-900 w-full uppercase tracking-widest"
                placeholder="PROMPT CMD..."
              />
              {!command && <div className="w-1.5 h-3.5 bg-white animate-pulse shrink-0" />}
           </form>
        </div>
        <div className="flex gap-1.5 ml-6 border-l border-white/5 pl-6">
           <button 
            onClick={() => onOrder("BUY")}
            className="px-5 h-7 bg-white text-black text-[9px] font-black uppercase tracking-widest hover:bg-gray-200 transition-all cursor-pointer active:scale-95"
           >
            Buy
           </button>
           <button 
            onClick={() => onOrder("SELL")}
            className="px-5 h-7 border border-white/10 text-white text-[9px] font-black uppercase tracking-widest hover:bg-white/5 transition-all cursor-pointer active:scale-95"
           >
            Sell
           </button>
        </div>
      </div>
    </div>
  );
}

export function BloombergSidebar() {
  return (
    <div className="w-72 flex flex-col bg-black">
      <div className="flex-1 flex flex-col">
        <div className="bg-white/5 border-b border-white/5 px-2 py-1.5 flex justify-between items-center text-[10px] font-black text-gray-500 uppercase tracking-widest">
          <span>Global Events</span>
          <Clock className="w-3 h-3 opacity-30" />
        </div>
        <div className="p-3 space-y-1 overflow-y-auto custom-scroll">
           {[
             { impact: "HIGH", title: "Fed Chair Testimony", time: "10:00", color: "bg-white text-black" },
             { impact: "MED", title: "Jobless Claims", time: "14:30", color: "bg-white/10 text-gray-100" },
             { impact: "LOW", title: "China Gold Res", time: "21:00", color: "bg-white/5 text-gray-600" },
           ].map((e, i) => (
             <div key={i} className="p-3 border border-white/5 bg-white/2 hover:border-white/10 group transition-all">
                <div className="flex justify-between items-center mb-1.5 font-black text-[8px] tracking-[0.2em] uppercase">
                   <span className={cn("px-1 py-0.5 rounded-sm", e.color)}>{e.impact}</span>
                   <span className="text-gray-800">{e.time}</span>
                </div>
                <div className="text-[11px] font-bold text-gray-500 group-hover:text-gray-200 transition-colors uppercase leading-tight">{e.title}</div>
             </div>
           ))}
        </div>
      </div>
      
      <div className="h-1/3 border-t border-white/5 flex flex-col bg-black">
        <div className="bg-white/5 border-b border-white/5 px-2 py-1.5 flex justify-between items-center text-[10px] font-black text-gray-500 uppercase tracking-widest">
          <span>Diagnostics</span>
          <Shield className="w-3 h-3 opacity-30" />
        </div>
        <div className="p-4 space-y-2 font-black text-[9px] uppercase tracking-[0.2em]">
           <div className="flex justify-between text-gray-800 font-bold">
              <span>System</span> <span className="text-white">v6.20 CORE</span>
           </div>
           <div className="flex justify-between text-gray-800 items-center font-bold">
              <span>Secure</span> <span className="text-green-500 flex items-center gap-2"><div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> SYNCED</span>
           </div>
           <div className="flex justify-between text-gray-800 font-bold">
              <span>Response</span> <span className="text-gray-600">8.4ms</span>
           </div>
        </div>
      </div>
    </div>
  );
}
