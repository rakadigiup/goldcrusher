"use client";

import React from "react";
import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";
import { Radio, Zap } from "lucide-react";

interface ChartPoint { x: number; y: number[]; }

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export function BloombergChart({ currentSymbol, chartData, activeTimeframe, onSelectTimeframe }: { currentSymbol: string, chartData: ChartPoint[], activeTimeframe: string, onSelectTimeframe: (tf: string) => void }) {
  return (
    <div className="h-2/3 flex flex-col border-b border-white/5 bg-black">
      <div className="bg-white/5 border-b border-white/5 px-2 py-1.5 flex justify-between items-center text-[10px] font-black text-gray-500 uppercase tracking-widest">
        <div className="flex items-center gap-4">
          <span className="text-white">Analysis // {currentSymbol}</span>
          <div className="flex gap-1.5">
            {["1M", "5M", "1H", "1D"].map(it => (
              <button 
                key={it} 
                onClick={() => onSelectTimeframe(it)}
                className={cn("px-2.5 py-0.5 text-[8px] font-black border border-white/5 tracking-wider transition-all", it === activeTimeframe ? "bg-white text-black border-white" : "bg-black text-gray-600 hover:text-white")}
              >
                {it}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="flex-1 p-2 bg-black">
        <Chart
          options={{
            chart: { type: 'candlestick', toolbar: { show: false }, background: '#000' },
            theme: { mode: 'dark' },
            xaxis: { type: 'datetime', labels: { style: { colors: '#333', fontSize: '9px' } }, axisBorder: { show: false } },
            yaxis: { opposite: true, labels: { style: { colors: '#333', fontSize: '9px' } } },
            grid: { borderColor: '#111', strokeDashArray: 2 },
            plotOptions: { candlestick: { colors: { upward: '#00ff00', downward: '#ff0000' } } },
          }}
          series={[{ data: chartData }]}
          type="candlestick"
          height="100%"
        />
      </div>
    </div>
  );
}

export function BloombergNews({ currentSymbol }: { currentSymbol: string }) {
  return (
    <div className="flex-1 flex flex-col bg-black">
       <div className="bg-white/5 border-b border-white/5 px-2 py-1.5 flex justify-between items-center text-[10px] font-black text-gray-500 uppercase tracking-widest">
         <span>Institutional Feed</span>
         <Radio className="w-3 h-3 opacity-30" />
       </div>
       <div className="flex-1 flex">
          <div className="flex-1 relative bg-black group overflow-hidden border-r border-white/5">
             <div className="absolute inset-0 bg-white/2 flex items-center justify-center">
                <div className="text-center">
                   <div className="w-12 h-12 border border-white/10 flex items-center justify-center mx-auto mb-2 bg-white/5 backdrop-blur-md rounded-md">
                      <Zap className="w-5 h-5 text-white" />
                   </div>
                   <div className="text-white font-black uppercase tracking-[0.2em] text-[9px] mb-1">{currentSymbol} Core Feed</div>
                   <div className="text-[8px] text-gray-600 font-bold tracking-widest">SUB-10MS LATENCY ACTIVE</div>
                </div>
             </div>
          </div>
          <div className="w-72 flex flex-col bg-black">
             <div className="p-1 px-3 border-b border-white/5 uppercase text-[9px] font-black text-white/50 bg-white/5 tracking-widest">RealTime</div>
             <div className="flex-1 overflow-y-auto custom-scroll p-3 space-y-4">
                {[
                  { title: "PBOC adds 5 tons gold", time: "2m", color: "text-green-500" },
                  { title: "Resistance at $2,950", time: "15m", color: "text-gray-700" },
                  { title: "Inflation sticky", time: "44m", color: "text-red-500" },
                ].map((n, i) => (
                  <div key={i} className="group border-b border-white/5 pb-3 last:border-none">
                     <div className="flex justify-between text-[8px] mb-1 font-black uppercase tracking-widest">
                        <span className={cn("px-1 py-0.5 rounded-sm bg-white/5", n.color)}>NW</span>
                        <span className="text-gray-800">{n.time}</span>
                     </div>
                     <div className="text-[11px] text-gray-400 font-bold leading-relaxed">{n.title}</div>
                  </div>
                ))}
             </div>
          </div>
       </div>
    </div>
  );
}
