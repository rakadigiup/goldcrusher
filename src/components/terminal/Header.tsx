"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { PriceData } from "./types";

// SUB-COMPONENT: Flashable Ticker Item
function TickerItem({ symbol, price, change, onClick }: { symbol: string, price: number, change: number, onClick: () => void }) {
  // Use CSS animation approach instead of setState in effect to avoid cascading renders
  const [flashClass, setFlashClass] = React.useState("");
  const prevPrice = React.useRef(price);

  React.useLayoutEffect(() => {
    if (price !== prevPrice.current) {
      const direction = price > prevPrice.current ? "up" : "down";
      prevPrice.current = price;
      setFlashClass(direction === "up" ? "bg-[#00ff00]/10" : "bg-[#ff0000]/10");
      const timer = setTimeout(() => setFlashClass(""), 800);
      return () => clearTimeout(timer);
    }
  }, [price]);

  return (
    <div 
      className={cn("flex items-center gap-2 cursor-pointer shrink-0 transition-colors duration-300 px-4", flashClass)} 
      onClick={onClick}
    >
      <span className="text-gray-600 font-bold uppercase tracking-widest text-[9px]">{symbol}</span>
      <span className={cn("font-bold tabular-nums text-[10px] transition-colors", change >= 0 ? "text-gray-100" : "text-gray-400")}>
        {price.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 })} {change >= 0 ? "▲" : "▼"}
      </span>
    </div>
  );
}

export function BloombergHeader({ currentSymbol, isOnline, currentTime }: { currentSymbol: string, isOnline: boolean, currentTime: string }) {
  return (
    <div className="h-8 bg-black flex items-center justify-between px-3 text-[10px] text-gray-500 font-bold select-none border-b border-white/5">
      <div className="flex items-center gap-4">
        <span className="text-white bg-white/5 px-2 py-0.5 rounded-sm tracking-tighter uppercase font-black">GOLDCRUSHER</span>
        <div className="flex items-center gap-2">
            <span className="text-gray-600 font-bold">CMD://</span>
            <span className="text-white uppercase font-black">{currentSymbol}</span>
        </div>
        <div className="h-3 w-px bg-white/10" />
        <span className="opacity-50 text-[9px] font-medium tracking-[0.2em]">INSTITUTIONAL CORE</span>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-1.5">
           <span className="opacity-40 text-[8px] uppercase">Synced</span>
           <div className={cn("w-1.5 h-1.5 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.2)] animate-pulse", isOnline ? "bg-green-500" : "bg-red-500")} />
        </div>
        <span className="font-mono tabular-nums opacity-60">{currentTime || "--:--:-- UTC"}</span>
      </div>
    </div>
  );
}

export function BloombergTicker({ symbols, prices, onSelect }: { symbols: string[], prices: Record<string, PriceData>, onSelect: (s: string) => void }) {
  return (
    <div className="overflow-hidden white-space-nowrap w-full border-b border-white/5 h-[28px] flex items-center bg-black select-none">
      <div className="flex animate-ticker gap-0 min-w-full items-center">
        {[...symbols, ...symbols].map((s, i) => {
          const p = prices[s];
          if (!p) return null;
          return <TickerItem key={`${s}-${i}`} symbol={s} price={p.price} change={p.change} onClick={() => onSelect(s)} />;
        })}
      </div>
      <style jsx>{`
        .animate-ticker {
          animation: ticker 40s linear infinite;
          display: flex;
        }
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
