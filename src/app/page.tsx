import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { Footer } from "@/components/sections/SupportSections";
import { AboutMe } from "@/components/sections/AboutMe";
import { Testimonials } from "@/components/sections/Testimonials";
import { Activity, Shield, Zap, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden selection:bg-white/10 selection:text-white bg-background font-sans">
      <Navbar />
      
      {/* High-Impact Hero (Static Landing) */}
      <HeroSection />

      {/* Corporate Summary (Core Solutions Preview) */}
      <section className="py-32 bg-background border-b border-white/5 relative">
         <div className="max-w-7xl mx-auto px-6">
            <header className="mb-20 text-center md:text-left flex flex-col md:flex-row items-end justify-between gap-10">
               <div className="max-w-3xl">
                  <span className="text-[10px] font-bold text-gray-500 block mb-4">Core Architecture</span>
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tighter">Unified SaaS Execution</h2>
                  <p className="text-gray-400 text-lg leading-relaxed">
                     Navigate our complete ecosystem of institutional trading solutions and real-time performance analytics. Built for professionals.
                  </p>
               </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {[
                  { title: "GoldCrusher EA MT5 Task Force", desc: "Browse our Flagship V1 through V6 bot ecosystems.", icon: Zap, href: "/products" },
                  { title: "Status Screen", desc: "Access the live Master Sync performance dashboard.", icon: Activity, href: "/dashboard" },
                  { title: "Indicators MT5", desc: "Discover technical indicators for tactical mastery.", icon: Shield, href: "/indicators" }
               ].map((mod) => (
                  <Link key={mod.title} href={mod.href} className="group h-full">
                     <div className="p-10 bg-white/5 border border-white/10 rounded-lg hover:border-white/20 hover:bg-white/10 transition-all flex flex-col h-full shadow-md">
                        <div className="w-12 h-12 bg-white flex items-center justify-center rounded-md mb-8 transition-transform shadow-xl">
                           <mod.icon className="w-6 h-6 text-black" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-4 tracking-tight leading-none">{mod.title}</h3>
                        <p className="text-sm text-gray-500 leading-relaxed mb-auto font-medium">{mod.desc}</p>
                        <div className="mt-10 flex items-center gap-2 text-[10px] font-bold text-white/40 group-hover:text-white transition-colors">
                           Enter Module <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </div>
                     </div>
                  </Link>
               ))}
            </div>
         </div>
      </section>

      {/* Institutional Leadership (About Me) */}
      <AboutMe />

      {/* Global Testimonials */}
      <Testimonials />

      <Footer />
    </main>
  );
}
