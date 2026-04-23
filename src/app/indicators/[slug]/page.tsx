import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/SupportSections";
import { indicators } from "@/lib/indicators";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const indicator = indicators.find((i) => i.slug === slug);
  
  if (!indicator) return { title: "Indicator Not Found" };

  return {
    title: `${indicator.name} | GoldCrusher Technical`,
    description: indicator.desc,
  };
}

export async function generateStaticParams() {
  return indicators.map((indicator) => ({
    slug: indicator.slug,
  }));
}

export default async function IndicatorPage({ 
  params, 
  searchParams 
}: { 
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { slug } = await params;
  const indicator = indicators.find((i) => i.slug === slug);

  if (!indicator) {
    notFound();
  }

  const WA_NUMBER = "6289605508308";
  const waMsg = encodeURIComponent(`Hi, I'm interested in purchasing the ${indicator.name} indicator for ${indicator.price}. Please provide more details.`);

  return (
    <main className="min-h-screen bg-background flex flex-col font-sans selection:bg-white/10 selection:text-white">
      <Navbar />
      
      <div className="flex-1 pt-40 pb-32">
        <div className="max-w-6xl mx-auto px-6">
          <Link 
            href="/indicators" 
            className="inline-flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-[10px] font-black mb-16 bg-white/[0.03] px-6 py-2 rounded-md border border-white/10 uppercase tracking-widest shadow-xl"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Technical Store
          </Link>

          <div className="flex flex-col gap-20">
            {/* Hero Detail Section */}
            <div className="flex flex-col p-10 lg:p-16 bg-white/[0.02] border border-white/5 rounded-xl shadow-3xl overflow-hidden relative group">
              <div className="absolute inset-0 bg-white/[0.01] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              
              <div className="flex flex-col gap-12 mb-20 relative z-10">
                <div className="w-full aspect-video rounded-xl overflow-hidden border border-white/5 relative group bg-black shadow-2xl">
                   <Image 
                      src={indicator.image} 
                      alt={indicator.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 80vw"
                      className="object-contain transition-transform duration-1000"
                      quality={75}
                      priority
                      unoptimized
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-40" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <Badge className="bg-white/10 text-white/50 mb-6 px-4 py-1 rounded-sm border-none text-[10px] font-black uppercase tracking-widest leading-none">
                    {indicator.fullName}
                  </Badge>
                  <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tighter leading-none mb-8">
                    {indicator.name}
                  </h1>
                  <p className="text-xl text-gray-400 font-medium leading-relaxed max-w-3xl mx-auto md:mx-0 tracking-tight">
                    {indicator.desc}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start relative z-10">
                 <div className="space-y-12">
                    <div>
                       <h3 className="text-white font-bold mb-6 text-2xl tracking-tighter leading-none uppercase">Internal Strategy</h3>
                       <p className="text-gray-400 leading-relaxed font-medium text-lg">
                          {indicator.longDesc}
                       </p>
                    </div>
                    <div className="space-y-6">
                       <h4 className="text-[10px] font-black text-white/20 uppercase tracking-widest border-b border-white/5 pb-4">Key Performance Indicators</h4>
                       <div className="grid grid-cols-1 gap-4">
                          {indicator.highlights.map((item, idx) => (
                            <div key={idx} className="flex items-center gap-4 py-4 px-8 bg-white/[0.02] rounded-md border border-white/[0.03] hover:bg-white/[0.04] transition-colors group/item">
                               <div className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover/item:bg-white transition-colors" />
                               <span className="text-gray-400 text-sm font-bold uppercase tracking-wider">{item}</span>
                            </div>
                          ))}
                       </div>
                    </div>
                 </div>

                 <div className="bg-black/60 border border-white/5 p-12 rounded-xl shadow-4xl text-center md:text-left backdrop-blur-3xl sticky top-32">
                    <span className="text-gray-600 text-[10px] font-black block mb-4 uppercase tracking-widest">Global Institutional License</span>
                    <div className="text-7xl font-bold text-white tracking-tighter tabular-nums mb-12 leading-none">
                       {indicator.price}
                    </div>
                    
                    <a 
                      href={`https://wa.me/${WA_NUMBER}?text=${waMsg}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block mb-8"
                    >
                      <Button className="w-full h-16 bg-white text-black hover:bg-gray-200 transition-all font-black text-sm rounded-md flex items-center justify-center gap-4 active:scale-95 shadow-xl border-none uppercase tracking-widest">
                        Acquire Active Key
                        <Zap className="w-4 h-4 fill-current" />
                      </Button>
                    </a>

                    <div className="pt-8 border-t border-white/5 space-y-4">
                       <div className="flex items-center gap-4 text-gray-700">
                          <ShieldCheck className="w-5 h-5 flex-shrink-0" />
                          <span className="text-[11px] font-black uppercase tracking-widest leading-tight">
                            Protocol Compatibility: {indicator.compatibility}
                          </span>
                       </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
