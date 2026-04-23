"use client";

import { Badge } from "@/components/ui/badge";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Alex Rivera",
    role: "Quantitative Trader",
    content: "The V6 engine's neural synchronization is unparalleled. We've seen a significant reduction in drawdown while maintaining target alpha even in high volatility.",
    rating: 5,
    firm: "Alpha Solutions"
  },
  {
    name: "Michael Chen",
    role: "Institutional Fund Manager",
    content: "Switching to GoldCrusher's institutional protocol transformed our execution speed. The vibration engine logic is precise and reliable across different market phases.",
    rating: 5,
    firm: "Grand Capital"
  },
  {
    name: "Sarah Jenkins",
    role: "Commodities Analyst",
    content: "The technical precision of these tools is elite. The V4 and V5 frameworks have become a core part of our commodities desk strategy.",
    rating: 5,
    firm: "Global Asset Desk"
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-32 bg-background border-b border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <Badge variant="outline" className="mb-6 px-4 py-1 border-white/10 text-gray-500 capitalize rounded-full">Institutional Feedback</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tighter">Global Testimonials</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed font-medium">
            Join the elite circle of traders leveraging GoldCrusher technical dominance for consistent market performance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name}>
              <div className="bg-white/2 border border-white/5 p-10 rounded-xl h-full flex flex-col hover:bg-white/5 transition-all duration-500 group relative">
                <Quote className="w-10 h-10 text-white/5 absolute top-10 right-10 group-hover:text-white/10 transition-colors" />
                
                <div className="flex gap-1 mb-8">
                  {[...Array(testimonial.rating)].map((_, starIdx) => (
                    <Star key={starIdx} className="w-3 h-3 fill-white text-white opacity-80" />
                  ))}
                </div>

                <p className="text-gray-400 text-base leading-relaxed mb-10 flex-1 font-medium italic">
                  &quot;{testimonial.content}&quot;
                </p>

                <div className="pt-8 border-t border-white/3 flex flex-col gap-1">
                  <span className="text-white font-bold text-lg tracking-tight">{testimonial.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">{testimonial.role}</span>
                    <span className="text-gray-800 text-[10px]">•</span>
                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{testimonial.firm}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
