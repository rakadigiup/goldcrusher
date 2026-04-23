"use client";

import React from "react";

export function BloombergFooter({ currentSymbol }: { currentSymbol: string }) {
  return (
    <div className="h-7 bg-black border-t border-white/5 flex items-center px-4 gap-8 text-[9px] text-gray-800 font-black select-none uppercase tracking-[0.2em]">
      <div className="flex items-center gap-3">
        <span className="text-gray-500 uppercase">CMD OK:</span>
        <span className="text-white border border-white/10 px-1.5 py-0.5 bg-white/5 tracking-widest uppercase">{currentSymbol}</span>
      </div>
      <div className="flex-1 flex gap-8">
         <div className="flex items-center gap-2 font-mono uppercase">CPU: <span className="text-gray-600 tracking-tight">12.4%</span></div>
         <div className="flex items-center gap-2 font-mono uppercase">MEM: <span className="text-gray-600 tracking-tight">4.2GB</span></div>
         <div className="flex items-center gap-2 font-mono uppercase">NODE: <span className="text-gray-600 tracking-tight">London_LND_06</span></div>
      </div>
      <div className="flex items-center gap-6">
         <span className="text-gray-500 hover:text-white cursor-help transition-colors">F1 HELP</span>
         <span className="text-green-500/80 uppercase tracking-widest text-[8px]">CORE SECURED</span>
      </div>
    </div>
  );
}
