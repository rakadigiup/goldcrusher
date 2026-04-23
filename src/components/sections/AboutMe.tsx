"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Shield, Award, Cpu, Globe } from "lucide-react";
import { IconBrandTelegram, IconBrandInstagram, IconBrandTiktok, IconBrandThreads } from "@tabler/icons-react";

export function AboutMe() {
  return (
    <section id="about" className="py-32 bg-background border-b border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-white/5 to-transparent opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Image Side */}
          <div className="relative group max-w-xs md:max-w-md mx-auto lg:mx-0">
            <div className="absolute -inset-4 bg-white/5 rounded-xl blur-2xl group-hover:bg-white/10 transition-all duration-700 opacity-30" />
            <div className="relative aspect-square rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-black/40">
              <Image
                src="/image/bob.jpeg"
                alt="Bob Sulaiman"
                fill
                priority
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                quality={90}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-60" />

              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/5 backdrop-blur-3xl border border-white/10 p-4 rounded-md shadow-2xl">
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[9px] font-black text-white/60 uppercase tracking-widest">Active Sync</span>
                  </div>
                  <div className="text-white font-bold text-base tracking-tight leading-none">Founder & Lead Architect</div>
                  
                  <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/10">
                    {[
                      { icon: IconBrandTelegram, href: "https://t.me/BobsGoldCrusherVIP" },
                      { icon: IconBrandInstagram, href: "https://www.instagram.com/goldcrusher_?igsh=am93eWRnZ3Q2dzU2" },
                      { icon: IconBrandTiktok, href: "https://www.tiktok.com/@bob.sulaiman1?_r=1&_t=ZS-95V0UJHdv52" },
                      { icon: IconBrandThreads, href: "https://www.threads.com/@donbobss1" }
                    ].map((social, i) => (
                      <a 
                        key={i} 
                        href={social.href} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-white transition-colors"
                      >
                        <social.icon size={18} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div className="flex flex-col">
            <Badge variant="outline" className="w-fit mb-8 px-4 py-1 border-white/10 text-gray-500 capitalize rounded-full">Leadership Protocol</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tighter leading-none">
              Bob Sulaiman
            </h2>
            <p className="text-lg md:text-xl font-medium text-gray-400 italic mb-10 tracking-tight leading-relaxed border-l-2 border-white/10 pl-6 font-sans">
              &quot;Experienced 22 years in Financial Trading, EA Metatrader Developer, Business Development, AI, and Cyber Security&quot;
            </p>

            <div className="grid grid-cols-2 gap-8 pt-12 border-t border-white/5">
              {[
                { label: "Experience", val: "22+ Years", icon: Award },
                { label: "Expertise", val: "Neural AI", icon: Cpu },
                { label: "Focus", val: "Security", icon: Shield },
                { label: "Global", val: "Market Ops", icon: Globe }
              ].map((item) => (
                <div key={item.label} className="group cursor-default">
                  <div className="flex items-center gap-4 mb-3">
                    <item.icon className="w-4 h-4 text-gray-600 group-hover:text-white transition-colors" />
                    <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">{item.label}</span>
                  </div>
                  <div className="text-xl font-bold text-white tracking-tight">{item.val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
