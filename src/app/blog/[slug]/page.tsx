import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/SupportSections";
import { getBlogPosts, getBlogPostBySlug } from "@/lib/blog";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, User } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  
  if (!post) return { title: "Entry Not Found" };

  return {
    title: `${post.title} | Market Pulse`,
    description: post.excerpt,
  };
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ 
  params 
}: { 
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background flex flex-col font-sans selection:bg-white/10 selection:text-white">
      <Navbar />
      
      <div className="flex-1 pt-40 pb-32">
        <div className="max-w-4xl mx-auto px-6">
          <Link 
            href="/blog" 
            className="inline-flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-[10px] font-black mb-16 bg-white/[0.03] px-6 py-2 rounded-md border border-white/10 uppercase tracking-widest shadow-xl"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Archive
          </Link>

          <article>
            <div className="mb-12">
               <Badge className="bg-white/10 text-white/50 mb-8 px-4 py-1 rounded-sm border-none text-[10px] font-black uppercase tracking-widest">
                  Intelligence Archive • {post.category}
               </Badge>
               <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tighter leading-none mb-12">
                  {post.title}
               </h1>
               <div className="flex items-center gap-8 border-y border-white/5 py-8">
                  <div className="flex items-center gap-3 text-gray-500">
                     <Clock className="w-4 h-4" />
                     <span className="text-[10px] font-black uppercase tracking-widest">{post.date}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-500">
                     <User className="w-4 h-4" />
                     <span className="text-[10px] font-black uppercase tracking-widest">GoldCrusher Research</span>
                  </div>
               </div>
            </div>

            <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-white/10 mb-20 bg-black shadow-3xl">
               <Image 
                 src={post.image} 
                 alt={post.title}
                 fill
                 className="object-contain"
                 priority
                 unoptimized
               />
               <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-40" />
            </div>

            <div className="prose prose-invert prose-lg max-w-none">
               <div 
                 className="blog-content"
                 dangerouslySetInnerHTML={{ __html: post.content }}
               />
            </div>
          </article>
        </div>
      </div>

      <Footer />
    </main>
  );
}
