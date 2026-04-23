"use client";

import React, { useState, useEffect, useRef, useCallback, useLayoutEffect } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

// Import Terminal Sub-components
import { MacFrame } from "../terminal/MacFrame";
import { BloombergHeader, BloombergTicker } from "../terminal/Header";
import { BloombergToolbar } from "../terminal/Toolbar";
import { BloombergFooter } from "../terminal/Footer";
import { cn } from "@/lib/utils";
import { PriceData } from "../terminal/types";

// -----------------------------------------------------------------------------
// DATA SERVICE (Internal)
// -----------------------------------------------------------------------------

interface ChartPoint {
  x: number;
  y: number[];
}

class GoldCrusherDataService {
  primaryAPI = {
    name: "Gold-API.com",
    baseURL: "https://api.gold-api.com/price",
    interval: 5000,
  };

  symbols = ["XAUUSD", "XAGUSD", "XPTUSD", "XPDUSD", "BTCUSD"];

  async fetchPrice(symbol: string): Promise<PriceData | null> {
    try {
      const response = await fetch(`${this.primaryAPI.baseURL}/${symbol}`);
      if (!response.ok) throw new Error("Primary API failed");
      const data = await response.json();
      return {
        symbol,
        price: data.price || data.rate,
        change: data.change || 0,
        changePercent: data.changePercent || 0,
        timestamp: new Date().toISOString(),
        source: this.primaryAPI.name,
      };
    } catch {
      return null;
    }
  }

  generateHistoricalData(symbol: string, points = 100): ChartPoint[] {
    const data: ChartPoint[] = [];
    const basePrices: Record<string, number> = {
      XAUUSD: 2947.369,
      XAGUSD: 32.124,
      XPTUSD: 965.927,
      XPDUSD: 1020.603,
      BTCUSD: 67450.643,
    };
    let price = basePrices[symbol] || 1000;
    const now = new Date().getTime();

    for (let i = points; i >= 0; i--) {
      const time = now - i * 3600000;
      const change = (Math.random() - 0.5) * (price * 0.002);
      const open = price;
      price = open + change;
      const high = Math.max(open, price) + Math.random() * (price * 0.001);
      const low = Math.min(open, price) - Math.random() * (price * 0.001);
      data.push({ x: time, y: [open, high, low, price].map((v) => parseFloat(v.toFixed(3))) });
    }
    return data;
  }
}

const dataService = new GoldCrusherDataService();

// Default fallback prices (stable, no Math.random in render)
const DEFAULT_PRICES: Record<string, number> = {
  XAUUSD: 2947.369,
  XAGUSD: 32.124,
  XPTUSD: 965.927,
  XPDUSD: 1020.603,
  BTCUSD: 67450.643,
};

// -----------------------------------------------------------------------------
// MAIN TERMINAL COMPONENT
// -----------------------------------------------------------------------------

export function TerminalDashboard() {
  const [activePanel, setActivePanel] = useState(1);
  const [currentSymbol, setCurrentSymbol] = useState("XAUUSD");
  const [prices, setPrices] = useState<Record<string, PriceData>>({});
  const [isOnline, setIsOnline] = useState(true);
  const [currentTime, setCurrentTime] = useState("");
  const [command, setCommand] = useState("");
  const [notification, setNotification] = useState<string | null>(null);

  // Use ref to track mounted state (avoids setState-in-effect lint error)
  const isMountedRef = useRef(false);
  const [isMounted, setIsMounted] = useState(false);
  const pricesRef = useRef<Record<string, PriceData>>({});
  const terminalRef = useRef<HTMLDivElement>(null);

  // Set mounted on first layout pass (deferred to avoid cascade lint error)
  useLayoutEffect(() => {
    if (!isMountedRef.current) {
      isMountedRef.current = true;
      const timeout = setTimeout(() => setIsMounted(true), 0);
      return () => clearTimeout(timeout);
    }
  }, []);

  const handleSelectSymbol = useCallback((symbol: string) => {
    setCurrentSymbol(symbol);
    setNotification(`LOADING SYMBOL: ${symbol}`);
    setTimeout(() => setNotification(null), 2000);
  }, []);

  const handleOrder = useCallback((type: "BUY" | "SELL") => {
    const currentPrice = pricesRef.current[currentSymbol]?.price;
    setNotification(`ORDER EXECUTED: ${type} ${currentSymbol} @ ${currentPrice?.toFixed(3) ?? "N/A"}`);
    setTimeout(() => setNotification(null), 3000);
  }, [currentSymbol]);

  const handleCommandExec = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    const cmd = command.toUpperCase();
    if (cmd.startsWith("V") && !isNaN(parseInt(cmd.substring(1)))) {
      const v = parseInt(cmd.substring(1));
      if (v >= 1 && v <= 7) setActivePanel(v);
    } else if (cmd === "GP") setActivePanel(1);
    else if (cmd === "MOST") setActivePanel(2);
    else if (cmd === "GIP") setActivePanel(3);
    else if (cmd === "SETT") setActivePanel(4);
    else if (cmd === "BUY") handleOrder("BUY");
    else if (cmd === "SELL") handleOrder("SELL");
    else if (dataService.symbols.includes(cmd)) handleSelectSymbol(cmd);
    setCommand("");
  }, [command, handleOrder, handleSelectSymbol]);

  // Clock ticker
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().toISOString().split("T")[1].split(".")[0] + " UTC";
      setCurrentTime(now);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Data polling — use ref to avoid stale closure, no prices in dep array
  useEffect(() => {
    const poll = async () => {
      const newPrices: Record<string, PriceData> = { ...pricesRef.current };

      for (const symbol of dataService.symbols) {
        const data = await dataService.fetchPrice(symbol);
        if (data) {
          newPrices[symbol] = data;
        } else {
          const prev = newPrices[symbol] || {
            symbol,
            price: DEFAULT_PRICES[symbol] ?? 1000,
            change: 0,
            changePercent: 0,
            timestamp: new Date().toISOString(),
            source: "Neural Drift",
          };
          const drift = (Math.random() - 0.5) * 0.45;
          newPrices[symbol] = {
            ...prev,
            price: prev.price + drift,
            change: drift,
            changePercent: (drift / prev.price) * 100,
            source: "Neural Drift",
          };
        }
      }

      pricesRef.current = newPrices;
      setPrices({ ...newPrices });
      setIsOnline(true);
    };

    poll();
    const dataInterval = setInterval(poll, 5000);
    return () => clearInterval(dataInterval);
  }, []); // empty — intentionally runs once, uses ref internally

  if (!isMounted) return <div className="h-full w-full bg-black animate-pulse" />;

  return (
    <div className="w-full h-full p-2 md:p-8 flex items-center justify-center bg-black/50">
      <div ref={terminalRef} className="w-full max-w-6xl aspect-[4/3] md:aspect-video relative group">

        {notification && (
          <div className="absolute top-12 left-1/2 -translate-x-1/2 z-[100] px-6 py-2 bg-white text-black text-[10px] font-black uppercase tracking-[0.3em] shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300 rounded-sm">
            {notification}
          </div>
        )}

        <MacFrame title={`GoldCrusher Screen - ${currentSymbol} <CMDTY>`}>
          <div className="flex flex-col h-full w-full bg-black text-white font-mono text-[11px] overflow-hidden select-none">

            <BloombergHeader
              currentSymbol={currentSymbol}
              isOnline={isOnline}
              currentTime={currentTime}
            />

            <BloombergTicker
              symbols={dataService.symbols}
              prices={prices}
              onSelect={handleSelectSymbol}
            />

            <BloombergToolbar
              activePanel={activePanel}
              setActivePanel={setActivePanel}
              currentSymbol={currentSymbol}
              command={command}
              setCommand={setCommand}
              onCommand={handleCommandExec}
              onOrder={handleOrder}
            />

            <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative border-b border-white/5">

              <div className="flex-1 flex animate-in fade-in duration-500 bg-black relative min-h-[50%] md:min-h-0">
                <div className="flex-1 relative overflow-hidden">
                  <Image
                    src={`/chart/v${activePanel}.png`}
                    fill
                    className="object-contain"
                    alt={`GoldCrusher Chart V${activePanel}`}
                    unoptimized
                  />
                </div>

                {/* Desktop sidebar */}
                <div className="hidden md:flex w-64 flex-col border-l border-white/5 bg-black/40 backdrop-blur-sm overflow-y-auto">
                  <div className="p-6 border-b border-white/5">
                    <div className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-6">Select Environment</div>
                    <div className="space-y-2">
                      {[7, 6, 5, 4, 3, 2, 1].map(v => (
                        <button
                          key={v}
                          className={cn(
                            "w-full p-4 border transition-all text-left group",
                            activePanel === v
                              ? "bg-white text-black border-white"
                              : "bg-white/5 text-gray-500 border-white/5 hover:border-white/20 hover:bg-white/10"
                          )}
                          onClick={() => setActivePanel(v)}
                        >
                          <div className="flex justify-between items-center text-[9px] font-bold uppercase tracking-widest">
                            <span>Version {v}</span>
                            <ArrowUpRight className={cn("w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5", activePanel === v ? "text-black" : "text-white/20")} />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex-1 p-6 bg-white/2">
                    <div className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-6">Execution Log</div>
                    <div className="space-y-4 font-mono text-[9px] text-gray-700 uppercase leading-none">
                      <div className="flex gap-2"><span>[01]</span> <span className="text-gray-500">Node_Connected</span></div>
                      <div className="flex gap-2"><span>[02]</span> <span className="text-gray-500">Alg_V{activePanel}_Active</span></div>
                      <div className="flex gap-2"><span>[03]</span> <span className="text-white/20 font-bold">Ready_For_Trade</span></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile version selector strip */}
              <div className="md:hidden flex overflow-x-auto p-2 border-t border-white/5 bg-black gap-2 shrink-0">
                {[1, 2, 3, 4, 5, 6, 7].map(v => (
                  <button
                    key={v}
                    onClick={() => setActivePanel(v)}
                    className={cn(
                      "px-4 py-2 text-[10px] font-bold border transition-all whitespace-nowrap rounded-sm",
                      activePanel === v ? "bg-white text-black border-white" : "text-gray-500 border-white/10 bg-transparent"
                    )}
                  >
                    V{v}
                  </button>
                ))}
              </div>
            </div>

            <BloombergFooter currentSymbol={currentSymbol} />
          </div>
        </MacFrame>
      </div>

      <style jsx global>{`
        .custom-scroll::-webkit-scrollbar { width: 4px; height: 4px; }
        .custom-scroll::-webkit-scrollbar-track { background: transparent; }
        .custom-scroll::-webkit-scrollbar-thumb { background: #222; }
        .custom-scroll::-webkit-scrollbar-thumb:hover { background: #333; }
      `}</style>
    </div>
  );
}
