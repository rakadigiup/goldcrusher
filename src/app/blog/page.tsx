import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/SupportSections";
import { getBlogPosts } from "@/lib/blog";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default async function BlogPage() {
  const posts = await getBlogPosts();
  return (
    <main className="min-h-screen bg-background flex flex-col font-sans selection:bg-white/10 selection:text-white">
      <Navbar />
      
      <div className="flex-1 pt-40 pb-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-24 text-center">
            <Badge variant="outline" className="mb-6 px-4 py-1 border-white/10 text-gray-500 capitalize rounded-full">Archive & Insights</Badge>
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 tracking-tighter">Market Pulse</h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed font-medium">
              Technical documentation, institutional research, and algorithmic insights from the GoldCrusher development lab.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Link 
                key={post.slug} 
                href={`/blog/${post.slug}`}
                className="group flex flex-col h-full bg-white/2 border border-white/5 rounded-xl overflow-hidden hover:bg-white/5 hover:border-white/10 transition-all duration-500 shadow-2xl"
              >
                <div className="relative aspect-video w-full overflow-hidden border-b border-white/5 bg-black">
                  <Image 
                    src={post.image} 
                    alt={post.title}
                    fill
                    className="object-contain transition-transform duration-1000"
                    unoptimized
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white text-black font-bold text-[9px] px-3 py-1 rounded-sm border-none shadow-xl uppercase">{post.category}</Badge>
                  </div>
                </div>
                
                <div className="p-8 flex-1 flex flex-col">
                  <div className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] mb-4">{post.date}</div>
                  <h2 className="text-2xl font-bold text-white mb-4 tracking-tight group-hover:text-white transition-colors leading-tight">{post.title}</h2>
                  <p className="text-gray-500 text-sm leading-relaxed mb-10 flex-1 font-medium italic">
                    {post.excerpt}
                  </p>
                  <div className="pt-8 border-t border-white/5 flex items-center justify-between text-[11px] font-black text-white/30 uppercase tracking-widest group-hover:text-white transition-colors">
                    Access Intelligence <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
