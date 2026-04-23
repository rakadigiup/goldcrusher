import { Navbar } from "@/components/sections/Navbar";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { Footer } from "@/components/sections/SupportSections";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "GoldCrusher | Software Store MT5",
  description: "Explore the complete range of GoldCrusher trading bots for MT5. From foundational entry levels to our flagship Version 6 with neural synchronization.",
};

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-background flex flex-col font-sans selection:bg-white/10 selection:text-white">
      <Navbar />
      
      {/* Institutional Hero for Products - REMOVED */}

      <div className="bg-background">
         <ProductGrid />
      </div>

      <Footer />
    </main>
  );
}
