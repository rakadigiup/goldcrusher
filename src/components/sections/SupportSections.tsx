"use client";

import { motion } from "framer-motion";
import { Cpu, Zap, Signal, Compass, CreditCard, Building2, Wallet, Send, Mail, MessageCircle, AlertCircle, ArrowUpRight, BarChart3, Globe, Shield } from "lucide-react";
import { IconBrandTelegram, IconBrandInstagram, IconBrandTiktok, IconBrandThreads } from "@tabler/icons-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

import { indicators } from "@/lib/indicators";

export function Indicators() {
  return (
    <section id="indicators" className="py-32 bg-background relative overflow-hidden">
       <div className="absolute inset-0 bg-linear-to-b from-white/5 to-transparent opacity-10 pointer-events-none" />
       
       <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-24">
             <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Indicators MT5</h2>
             <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
                Enhance your trading strategy with our range of institutional-grade tactical indicators.
             </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
             {indicators.map((ind, idx) => (
               <div
                  key={ind.name}
               >
                  <Card className="bg-white/5 border-white/10 p-10 group relative transition-all duration-300 rounded-lg hover:border-white/20 h-full flex flex-col shadow-xl">
                     <div className="flex flex-col gap-8 items-start relative z-10 h-full">
                        <div className="flex justify-between items-start w-full">
                           <div className="w-16 h-16 rounded-md bg-white flex items-center justify-center shrink-0 shadow-md transition-transform">
                              <ind.icon className="w-8 h-8 text-black" />
                           </div>
                           <div className="text-right">
                              <span className="text-[10px] text-gray-500 font-bold block mb-1">Standard License</span>
                              <div className="text-2xl font-bold text-white tracking-tighter">{ind.price}</div>
                           </div>
                        </div>
                        <div className="flex-1 flex flex-col">
                           <h3 className="text-2xl font-bold text-white mb-4 leading-tight">{ind.name}</h3>
                           <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-sm flex-1">{ind.desc}</p>
                           <Link 
                             href={`/indicators/${ind.slug}`}
                             className="w-full"
                           >
                             <Button variant="outline" className="w-full rounded-md h-10 px-8 border-white/10 text-gray-400 font-bold text-xs transition-all bg-white/5">
                                Technical Details
                                <ArrowUpRight className="w-4 h-4 ml-2" />
                             </Button>
                           </Link>
                        </div>
                     </div>
                  </Card>
               </div>
             ))}
          </div>
       </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-background pt-32 pb-20 border-t border-white/5">
       <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-32 text-center md:text-left">
             <div className="lg:col-span-5 pr-0 lg:pr-20">
                <Link href="/" className="flex items-center gap-3 mb-8 group justify-center md:justify-start">
                   <div className="w-10 h-10 rounded-md bg-white flex items-center justify-center p-2 shadow-md">
                      <Cpu className="w-full h-full text-black" />
                   </div>
                   <span className="font-bold text-white text-2xl tracking-tight">
                      GoldCrusher
                   </span>
                </Link>
                <p className="text-gray-500 text-base leading-relaxed mb-10 max-w-sm mx-auto md:mx-0">
                   A leading institution in automated gold trading systems. Precision-engineered solutions for the global XAUUSD market.
                </p>
                <div className="flex items-center gap-4 justify-center md:justify-start">
                  {[
                    { icon: IconBrandTelegram, href: "https://t.me/BobsGoldCrusherVIP" },
                    { icon: IconBrandInstagram, href: "https://www.instagram.com/goldcrusher_?igsh=am93eWRnZ3Q2dzU2" },
                    { icon: IconBrandTiktok, href: "https://www.tiktok.com/@bob.sulaiman1?_r=1&_t=ZS-95V0UJHdv52" },
                    { icon: IconBrandThreads, href: "https://www.threads.com/@donbobss1" },
                    { icon: Mail, href: "mailto:bobstechnologies@gmail.com" },
                    { icon: MessageCircle, href: "https://wa.me/6289605508308" }
                  ].map((social, i) => (
                    <a 
                      key={i} 
                      href={social.href} 
                      className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center hover:bg-white hover:text-black transition-all text-gray-600 bg-white/5 shadow-md"
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
             </div>

             <div className="lg:col-span-2 space-y-8">
                <h4 className="text-xs font-bold text-gray-500">Product List</h4>
                <ul className="space-y-4">
                   <li><Link href="/products" className="text-gray-400 text-sm font-medium hover:text-white transition-colors">Master Version 6</Link></li>
                   <li><Link href="/indicators" className="text-gray-400 text-sm font-medium hover:text-white transition-colors">Indicator Store</Link></li>
                   <li><Link href="/blog" className="text-gray-400 text-sm font-medium hover:text-white transition-colors">Market Pulse Blog</Link></li>
                </ul>
             </div>

             <div className="lg:col-span-2 space-y-8">
                <h4 className="text-xs font-bold text-gray-500">Information</h4>
                <ul className="space-y-4">
                   {["System Data", "Risk Protocol", "API Sync", "Technical Support"].map(item => (
                     <li key={item}><Link href="#" className="text-gray-400 text-sm font-medium hover:text-white transition-colors">{item}</Link></li>
                   ))}
                </ul>
             </div>

             <div className="lg:col-span-3 space-y-8">
                <h4 className="text-xs font-bold text-gray-500">Compliance</h4>
                <ul className="space-y-4">
                   {["Terms of Service", "Privacy Policy", "Company Registry", "Risk Disclosure"].map(item => (
                     <li key={item}><Link href="#" className="text-gray-400 text-sm font-medium hover:text-white transition-colors">{item}</Link></li>
                   ))}
                </ul>
             </div>
          </div>

          <div className="pt-16 border-t border-white/5 flex flex-col lg:flex-row items-center justify-between gap-10">
             <div className="flex flex-wrap justify-center gap-12 opacity-30">
                <div className="flex items-center gap-2 grayscale"><Wallet className="w-4 h-4" /><span className="text-[10px] font-bold">Secured Payments</span></div>
                <div className="flex items-center gap-2 grayscale"><Building2 className="w-4 h-4" /><span className="text-[10px] font-bold">Financial Hub</span></div>
                <div className="flex items-center gap-2 grayscale"><Globe className="w-4 h-4" /><span className="text-[10px] font-bold">Global Distribution</span></div>
             </div>
             
             <div className="text-[10px] font-bold text-gray-800">
               © 2026 GoldCrusher • All Rights Reserved
             </div>
          </div>

          <div className="bg-red-950/10 rounded-lg p-8 border border-red-900/20 flex flex-col md:flex-row items-center gap-8 mt-16 max-w-4xl mx-auto shadow-md">
             <div className="w-12 h-12 rounded-full border border-red-900/30 flex items-center justify-center shrink-0 bg-red-950/20">
                <Shield className="w-6 h-6 text-red-500" />
             </div>
             <p className="text-sm font-medium text-gray-700 leading-relaxed text-center md:text-left">
               <span className="text-red-500 font-bold mr-2">Standard Risk Disclosure:</span> 
               Trading foreign exchange (Forex) and contracts for difference (CFDs) carries a high level of risk to your capital. You should only trade with money you can afford to lose. Past performance of any trading system is not a reliable indicator of future results.
             </p>
          </div>
       </div>
    </footer>
  );
}
