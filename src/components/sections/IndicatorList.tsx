"use client";

import { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { indicators } from "@/lib/indicators";
import Image from "next/image";
import Link from "next/link";

export function IndicatorList() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-32 max-w-7xl mx-auto px-4 md:px-6">
      {indicators.map((indicator) => {
        const Icon = indicator.icon as LucideIcon;
        return (
          <Link
            key={indicator.slug}
            href={`/indicators/${indicator.slug}`}
            className="flex hover:no-underline transition-transform active:scale-95"
          >
            <Card className={cn(
              "group relative bg-white/2 border-white/5 transition-all duration-300 w-full flex flex-col overflow-hidden rounded-xl hover:bg-white/5 hover:border-white/10 shadow-2xl"
            )}>
              <div className="aspect-video w-full overflow-hidden border-b border-white/5 relative bg-black/40">
                 <Image 
                    src={indicator.image} 
                    alt={indicator.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-contain"
                    quality={75}
                    priority
                    unoptimized
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60" />
              </div>
              <CardHeader className="pt-8 px-8 pb-4">
                <div className="w-10 h-10 rounded-md bg-white/5 flex items-center justify-center border border-white/10 mb-6 group-hover:bg-white group-hover:border-white transition-all">
                  <Icon className="w-4 h-4 text-white/40 group-hover:text-black transition-colors" />
                </div>
                <CardTitle className="text-xl font-bold text-white mb-2 tracking-tight leading-tight">{indicator.name}</CardTitle>
                <CardDescription className="text-gray-500 text-[11px] h-10 line-clamp-2 leading-relaxed font-medium">{indicator.desc}</CardDescription>
              </CardHeader>

              <CardContent className="px-8 flex-1 pb-6">
                <div className="space-y-3 pt-6 border-t border-white/3">
                  {indicator.highlights.slice(0, 2).map((highlight, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-1 h-1 rounded-full bg-white/20" />
                      <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider truncate">{highlight}</span>
                    </div>
                  ))}
                  <div className="text-[9px] text-white/30 pt-3 font-black uppercase tracking-widest flex items-center gap-1.5 group-hover:text-white transition-colors">
                     Learn Core Protocol <span>→</span>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="p-8 flex flex-col items-center gap-4 border-t border-white/3 bg-white/1">
                <div className="text-2xl font-black text-white tracking-tighter tabular-nums leading-none">{indicator.price}</div>
                <div className="w-full">
                  <Button className="w-full bg-white text-black hover:bg-gray-200 transition-all font-bold h-11 rounded-md text-[10px] border-none shadow-xl uppercase tracking-widest active:scale-95">
                    View Details
                  </Button>
                </div>
              </CardFooter>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
