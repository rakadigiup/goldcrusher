"use client";

import React from "react";

export function MacFrame({ children, title = "GoldCrusher Screen v6.20" }: { children: React.ReactNode, title?: string }) {
  return (
    <div className="w-full h-full flex flex-col bg-[#050505] rounded-xl overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/5">
      {/* SaaS Style Title Bar */}
      <div className="h-10 bg-black flex items-center justify-between px-4 select-none border-b border-white/5 backdrop-blur-xl">
        <div className="flex gap-2 w-20">
          <div className="w-3 h-3 rounded-full bg-white/10 border border-white/5" />
          <div className="w-3 h-3 rounded-full bg-white/10 border border-white/5" />
          <div className="w-3 h-3 rounded-full bg-white/10 border border-white/5" />
        </div>
        <div className="flex-1 text-center">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">{title}</span>
        </div>
        <div className="w-20" />
      </div>
      
      {/* Terminal Content */}
      <div className="flex-1 relative overflow-hidden bg-black">
        {children}
      </div>
    </div>
  );
}
