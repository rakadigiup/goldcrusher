"use client";

import React, { useLayoutEffect, useRef, useState, useMemo, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Activity } from "lucide-react";
import { PriceData } from "./types";

// SUB-COMPONENT: Flashable Price Cell
function PriceCell({ price, change }: { price: number, change: number }) {
  const [flashClass, setFlashClass] = useState("");
  const prevPrice = useRef(price);

  useLayoutEffect(() => {
    if (price !== prevPrice.current) {
      const direction = price > prevPrice.current ? "up" : "down";
      prevPrice.current = price;

      const flashTimer = setTimeout(() => {
        setFlashClass(direction === "up" ? "bg-green-600/20" : "bg-red-600/20");
      }, 0);

      const timer = setTimeout(() => setFlashClass(""), 800);
      return () => {
        clearTimeout(flashTimer);
        clearTimeout(timer);
      };
    }
  }, [price]);

  return (
    <div className={cn("text-right tabular-nums px-2 transition-all duration-300", flashClass)}>
      <div className={cn("font-bold text-[11px]", change >= 0 ? "text-green-500" : "text-red-500")}>
        {price.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 })}
      </div>
    </div>
  );
}

export function BloombergWatchlist({ symbols, prices, currentSymbol, onSelect }: { symbols: string[], prices: Record<string, PriceData>, currentSymbol: string, onSelect: (s: string) => void }) {
  return (
    <div className="flex-1 flex flex-col min-h-0 border-r border-white/5 bg-black">
      <div className="bg-white/5 border-b border-white/5 px-2 py-1.5 flex justify-between items-center text-[10px] font-black text-gray-500 uppercase tracking-widest">
        <span>Monitor</span>
        <Activity className="w-3 h-3 opacity-30" />
      </div>
      <div className="flex-1 overflow-y-auto custom-scroll transition-all">
        {symbols.map(s => {
          const p = prices[s];
          return (
            <div
              key={s}
              onClick={() => onSelect(s)}
              className={cn("px-4 py-2.5 border-b border-white/5 flex justify-between items-center cursor-pointer hover:bg-white/5",
                currentSymbol === s ? "bg-white/5 border-l-2 border-l-white" : "")}
            >
              <div>
                <div className={cn("font-black text-[11px]", currentSymbol === s ? "text-white" : "text-gray-400")}>{s}</div>
                <div className="text-[8px] text-gray-600 font-bold uppercase tracking-widest">Spot Index</div>
              </div>
              <PriceCell price={p?.price || 0} change={p?.change ?? 0} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function BloombergOrderBook({ currentPrice }: { currentPrice?: PriceData }) {
  // Stable mock data via useMemo (no Math.random in render)
  const mockRows = useMemo(() => {
    return Array(3).fill(0).map((_, i) => ({
      askSize: (Math.sin(i * 1.7 + 1) * 50 + 100).toFixed(1),
      bidSize: (Math.cos(i * 2.1 + 0.5) * 100 + 150).toFixed(1),
    }));
  }, []);

  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => setTime(new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-64 border-t border-white/5 flex flex-col bg-black border-r">
      <div className="bg-white/5 border-b border-white/5 px-2 py-1.5 flex justify-between items-center text-[10px] font-black text-gray-500 uppercase tracking-widest">
        <span>Execution Depth</span>
        <Activity className="w-3 h-3 opacity-30" />
      </div>
      <div className="flex-1 overflow-y-auto font-mono text-[9px] px-2 py-2 tabular-nums custom-scroll scroll-smooth">
        <div className="grid grid-cols-3 text-gray-700 font-bold mb-2 border-b border-white/5 pb-1 uppercase text-[8px] tracking-widest">
          <span className="text-right pr-2">Size</span>
          <span className="text-center">Rate</span>
          <span className="text-right">Synced</span>
        </div>
        {mockRows.map((row, i) => (
          <div key={`ask-${i}`} className="grid grid-cols-3 text-red-500/80 py-0.5 hover:bg-white/5">
            <span className="text-right pr-2 opacity-40">{row.askSize}</span>
            <span className="text-center font-bold">{((currentPrice?.price ?? 2947.369) + (3 - i) * 0.15).toFixed(3)}</span>
            <span className="text-right text-gray-800 text-[8px]">{time}</span>
          </div>
        ))}
        <div className="py-1 my-2 bg-white/5 text-white flex justify-between px-3 font-black border-y border-white/5 text-[9px] tracking-widest uppercase">
          <span className="opacity-40">Spread</span>
          <span>0.050</span>
          <span className="opacity-40">Fixed</span>
        </div>
        {mockRows.map((row, i) => (
          <div key={`bid-${i}`} className="grid grid-cols-3 text-green-500/80 py-0.5 hover:bg-white/5">
            <span className="text-right pr-2 opacity-40">{row.bidSize}</span>
            <span className="text-center font-bold">{((currentPrice?.price ?? 2947.369) - (i + 1) * 0.15).toFixed(3)}</span>
            <span className="text-right text-gray-800 text-[8px]">{time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
