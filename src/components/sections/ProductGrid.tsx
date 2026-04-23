"use client";

import { Package, Layers, TrendingUp, ArrowRight } from "lucide-react";
import Image from "next/image";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const products = [
  {
    id: "v6",
    name: "GoldCrusher V6",
    image: "/legacy/v6.png",
    price: "$119",
    description: "The flagship trading engine. Maximum precision, zero compromise.",
    features: ["Quantum Algorithm", "Vibration Engine", "Max Loss -$3.50 Locked", "Small Drawdown"],
    popular: true,
    tag: "Flagship"
  },
  {
    id: "v5",
    name: "GoldCrusher V5",
    image: "/legacy/v5.png",
    price: "$99",
    description: "Elite trading system with neural network integration",
    features: ["Neural Network", "Predictive Analytics", "Auto-Optimization", "Small Drawdown"],
    popular: false,
    tag: "Advanced"
  },
  {
    id: "v4",
    name: "GoldCrusher V4",
    image: "/legacy/v4.png",
    price: "$89",
    description: "Professional grade with institutional features",
    features: ["Smart Money Concepts", "Liquidity Sweeps", "Advanced Hedging", "Small Drawdown"],
    popular: false,
    tag: "Professional"
  },
  {
    id: "v3",
    name: "GoldCrusher V3",
    image: "/legacy/v3.png",
    price: "$49",
    description: "Advanced pattern recognition with machine learning",
    features: ["ML Patterns", "Hedge Mode", "Multi-Pair", "Small Drawdown"],
    popular: false,
    tag: "Intermediate"
  },
  {
    id: "v2",
    name: "GoldCrusher V2",
    image: "/legacy/v2.png",
    price: "$79",
    description: "Enhanced algorithm with multi-timeframe analysis",
    features: ["MTF Analysis", "Dynamic SL", "News Filter", "Small Drawdown"],
    popular: false,
    tag: "Essential"
  },
  {
    id: "v1",
    name: "GoldCrusher V1",
    image: "/legacy/v1.png",
    price: "$49",
    description: "Entry-level automated trading with basic risk management",
    features: ["Basic Entry Logic", "Simple SL/TP", "Standard Execution", "Small Drawdown"],
    popular: false,
    tag: "Foundation"
  }
];

export function ProductGrid() {
  return (
    <section id="products" className="py-32 bg-background border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <Badge variant="outline" className="mb-6 px-4 py-1 border-white/10 text-gray-500 capitalize rounded-full">Complete Ecosystem</Badge>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tighter">GoldCrusher EA MT5 Task Force</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed font-medium">
            Discover the complete GoldCrusher lineup. From our foundational Entry tier to our flagship Neural synchronization engine.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {products.map((product, idx) => (
            <div
              key={product.id}
              className="flex"
            >
              <Card className={cn(
                "group relative bg-white/2 border-white/5 transition-all duration-500 w-full flex flex-col overflow-hidden rounded-xl hover:bg-white/5 hover:border-white/10 shadow-2xl",
                product.popular ? "ring-1 ring-white/10" : ""
              )}>
                <div className="absolute top-6 right-6 z-10 flex gap-2">
                  {product.popular && (
                    <Badge className="bg-white text-black font-bold text-[9px] px-3 py-1 rounded-sm border-none">Most Popular</Badge>
                  )}
                  <Badge variant="outline" className="border-white/10 text-[9px] px-3 py-1 rounded-sm text-gray-500 bg-black/40 backdrop-blur-sm uppercase">{product.tag}</Badge>
                </div>

                <CardHeader className="pt-12 px-10">
                  <div className="relative h-56 w-full mb-8 bg-white/5 rounded-lg border border-white/10 overflow-hidden flex items-center justify-center shadow-2xl">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-contain opacity-80 group-hover:opacity-100 transition-opacity"
                      quality={75}
                      priority
                      unoptimized
                    />
                  </div>
                  <CardTitle className="text-2xl font-bold text-white mb-3 tracking-tight">{product.name}</CardTitle>
                  <CardDescription className="text-gray-500 text-sm h-10 line-clamp-2 leading-relaxed">{product.description}</CardDescription>
                </CardHeader>

                <CardContent className="px-10 flex-1">
                  <div className="space-y-4 py-8 border-t border-white/3">
                    {product.features.map(feature => (
                      <div key={feature} className="flex items-center gap-4">
                        <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                        <span className="text-[12px] text-gray-400 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="p-10 flex flex-col items-center gap-6 border-t border-white/3 bg-white/1">
                  <div className="flex flex-col items-center">
                    <span className="text-gray-600 text-[10px] font-bold mb-1 uppercase tracking-widest">Lifetime License</span>
                    <div className="text-3xl font-bold text-white tracking-tighter">{product.price}</div>
                  </div>
                  <a
                    href={`https://wa.me/6289605508308?text=${encodeURIComponent(`Hi, I'm interested in purchasing ${product.name} - ${product.price}. Please provide more details.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <Button className="w-full bg-white text-black hover:bg-white/90 transition-all font-bold h-12 rounded-md text-xs shadow-xl active:scale-95 border-none">
                      Acquire Access
                    </Button>
                  </a>
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>

        {/* Promotional Stack */}
        <div className="space-y-8 mb-32">
          {/* Top: Full Collection Access (Master Bundle) */}
          <div className="bg-white/3 border border-white/5 p-10 lg:p-12 rounded-xl shadow-3xl relative overflow-hidden group">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
              <div className="flex flex-col md:flex-row items-center gap-10 flex-1 text-center md:text-left">
                <div className="w-24 h-24 bg-white rounded-xl flex items-center justify-center p-4">
                  <TrendingUp className="w-12 h-12 text-black" />
                </div>
                <div>
                  <Badge className="bg-white text-black px-4 py-1 text-[10px] font-bold mb-4 rounded-sm border-none">Ecosystem Access</Badge>
                  <h3 className="text-4xl font-black text-white mb-3 tracking-tighter">Full Collection Access</h3>
                  <p className="text-gray-400 text-lg font-medium leading-relaxed max-w-2xl">
                    Claim immediate access to all bot versions (V1 to V6). Complete tactical dominance.
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-center md:items-end gap-6 bg-black/40 p-10 rounded-xl border border-white/5 w-full md:w-auto shadow-2xl">
                <div className="text-right">
                  <span className="text-gray-500 line-through text-lg block mb-1">$354.00</span>
                  <div className="text-6xl font-black text-white tracking-tighter tabular-nums leading-none">$149</div>
                </div>
                <a
                  href="https://wa.me/6289605508308?text=Hi, I'd like to claim the Full Access V1-V6 Bundle (V1-V6) for $149."
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "default" }), "w-full md:w-56 h-12 bg-white text-black font-bold rounded-md flex items-center justify-center gap-2 text-xs transition-all active:scale-95 border-none")}
                >
                  Claim Bundle <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Middle: Claim Bundle */}
          <div className="bg-white/2 border border-white/5 p-10 lg:p-12 rounded-xl shadow-3xl relative overflow-hidden group">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
              <div className="flex flex-col md:flex-row items-center gap-10 flex-1 text-center md:text-left">
                <div>
                  <Badge className="bg-white/10 text-white hover:bg-white/20 px-4 py-1 text-[10px] font-bold mb-4 rounded-sm border-none backdrop-blur-md">Special Configuration</Badge>
                  <h3 className="text-3xl font-bold text-white mb-3 tracking-tight">Claim Bundle</h3>
                  <p className="text-gray-400 text-base font-medium leading-relaxed max-w-2xl">
                    Claim immediately access to 2 EA and 2 Indicators. Our tactical starter solution designed for balanced risk.
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-center md:items-end gap-6 bg-white/2 p-10 rounded-xl border border-white/5 w-full md:w-auto">
                <div className="text-right">
                  <div className="text-5xl font-black text-white tracking-tighter tabular-nums leading-none">$119</div>
                </div>
                <a
                  href="https://wa.me/6289605508308?text=Hi, I'd like to claim the Claim Bundle (2 EA and 2 Indicators) for $119."
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "default" }), "w-full md:w-56 h-12 bg-white text-black font-bold rounded-md flex items-center justify-center gap-2 text-xs transition-all active:scale-95 border-none")}
                >
                  Claim Access
                </a>
              </div>
            </div>
          </div>

          {/* Bottom: V7 Limited Edition */}
          <div className="bg-red-950/3 border border-red-900/10 p-10 lg:p-12 rounded-xl shadow-3xl relative overflow-hidden group">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
              <div className="flex flex-col md:flex-row items-center gap-10 flex-1 text-center md:text-left">
                <div className="w-64 h-64 bg-black/40 rounded-xl border border-red-900/10 p-6 shrink-0 flex items-center justify-center shadow-3xl">
                  <Image src="/legacy/v7.png" alt="V7 Orbital" width={240} height={240} className="object-contain opacity-100 transition-transform duration-700" />
                </div>
                <div>
                  <Badge className="bg-red-600 text-white px-4 py-1 text-[10px] font-bold mb-4 rounded-sm border-none shadow-lg uppercase tracking-widest">Limited Edition</Badge>
                  <h3 className="text-5xl font-black text-white mb-4 tracking-tighter leading-none italic">GoldCrusher V7 - Orbital Grid</h3>
                  <p className="text-gray-400 text-lg font-medium leading-relaxed max-w-2xl">
                    Standalone access to our specialized Orbital Grid execution engine. Hardware-locked edition for elite traders.
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-center md:items-end gap-6 bg-black/40 p-10 rounded-xl border border-red-900/10 w-full md:w-auto shadow-2xl">
                <div className="text-right">
                  <div className="text-5xl font-black text-red-500 tracking-tighter tabular-nums leading-none">$199</div>
                </div>
                <a
                  href="https://wa.me/6289605508308?text=Hi, I'm interested in the Special Limited Version: EA GoldCrusher V7 Orbital Grid Edition for $199."
                  target="_blank"
                  className={cn(buttonVariants({ variant: "destructive" }), "w-full md:w-56 h-12 bg-red-600 hover:bg-red-700 text-white font-bold rounded-md flex items-center justify-center gap-2 text-xs transition-all active:scale-95 border-none uppercase tracking-widest")}
                >
                  Acquire V7 Orbital
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Transaction Protocol & Notes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32 bg-white/1 p-12 rounded-xl border border-white/3">
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-md bg-white/3 flex items-center justify-center border border-white/5">
                <span className="text-[10px] font-bold text-white/40">01</span>
              </div>
              <h4 className="text-white font-bold text-lg tracking-tight">Purchase Protocol</h4>
            </div>
            <ul className="space-y-6">
              <li className="flex gap-4 group">
                <div className="w-1.5 h-1.5 rounded-full bg-white/20 mt-2 group-hover:bg-white transition-colors" />
                <p className="text-gray-400 text-sm leading-relaxed font-medium">
                  Payment is made via Bank Transfer or Cryptocurrency (USDT/BTC).
                </p>
              </li>
              <li className="flex gap-4 group">
                <div className="w-1.5 h-1.5 rounded-full bg-white/20 mt-2 group-hover:bg-white transition-colors" />
                <p className="text-gray-400 text-sm leading-relaxed font-medium">
                  Delivery includes .ex5 file, activation instructions, and capital management guidelines.
                </p>
              </li>
            </ul>
          </div>
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-md bg-white/3 flex items-center justify-center border border-white/5">
                <span className="text-[10px] font-bold text-white/40">02</span>
              </div>
              <h4 className="text-white font-bold text-lg tracking-tight">Support Readiness</h4>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed font-medium">
              Elite support specialists assist with deployment post-validation. Licenses are hardware-locked to ensure execution integrity and account security.
            </p>
          </div>
        </div>

        {/* Full Version Matrix */}
        <div className="mt-20 overflow-x-auto pb-12">
          <div className="min-w-[900px] bg-white/1 rounded-xl border border-white/3 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/3 bg-white/2">
                  <th className="py-10 px-12 text-[11px] font-black text-gray-500 uppercase tracking-widest">Version Matrix</th>
                  <th className="py-10 px-8 text-[11px] font-black text-gray-500 uppercase tracking-widest text-center">Neural Sync</th>
                  <th className="py-10 px-8 text-[11px] font-black text-gray-500 uppercase tracking-widest text-center">Risk Protocol</th>
                  <th className="py-10 px-8 text-[11px] font-black text-gray-500 uppercase tracking-widest text-center">Multi-Pair</th>
                  <th className="py-10 px-8 text-[11px] font-black text-gray-500 uppercase tracking-widest text-center">MT5 Ready</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { v: "Version 6.0", n: "Yes", r: "Locked", m: "No", mt: "Yes" },
                  { v: "Version 5.2", n: "No", r: "Locked", m: "Yes", mt: "Yes" },
                  { v: "Version 4.0", n: "No", r: "Locked", m: "No", mt: "Yes" },
                  { v: "Version 3.1", n: "No", r: "Locked", m: "No", mt: "Yes" },
                  { v: "Version 2.0", n: "No", r: "Locked", m: "No", mt: "Yes" },
                  { v: "Version 1.0", n: "No", r: "Locked", m: "No", mt: "Yes" }
                ].map((row, i) => (
                  <tr key={row.v} className={cn("border-b border-white/2 hover:bg-white/3 transition-colors", i === 0 ? "bg-white/2" : "")}>
                    <td className="py-10 px-12">
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-bold text-white">{row.v}</span>
                        {i === 0 && <Badge className="text-[8px] bg-white/10 text-white rounded-sm border-none uppercase font-black">Current</Badge>}
                      </div>
                    </td>
                    <td className="py-10 px-8 text-center text-xs font-bold text-gray-500">{row.n}</td>
                    <td className="py-10 px-8 text-center text-xs font-bold text-gray-500">{row.r}</td>
                    <td className="py-10 px-8 text-center text-xs font-bold">
                      {row.m === "Yes" ? (
                        <Badge className="bg-white text-black rounded-sm border-none text-[8px] px-3 font-black uppercase">All Pairs</Badge>
                      ) : (
                        <span className="text-gray-700">No</span>
                      )}
                    </td>
                    <td className="py-10 px-8 text-center text-xs font-bold text-gray-500">{row.mt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-12 text-center">
            <p className="text-[10px] text-gray-600 font-bold leading-relaxed px-12 uppercase tracking-widest">
              Notes: All technical specifications are based on official latency benchmarks. Neural synchronization is exclusive to the Version 6 flagship license.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
