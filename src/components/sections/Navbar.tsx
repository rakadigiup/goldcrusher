"use client";

import { Cpu, Menu } from "lucide-react";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 h-16 flex items-center transition-all duration-300 border-b",
        scrolled || mobileMenuOpen
          ? "bg-black/90 backdrop-blur-md border-white/10 shadow-2xl" 
          : "bg-transparent border-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto w-full px-4 md:px-6 flex items-center justify-between">
        {/* Brand */}
        <Link 
          href="/" 
          className="flex items-center gap-2 md:gap-3 transition-opacity hover:opacity-80 shrink-0"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className="w-7 h-7 md:w-8 md:h-8 rounded-md bg-white flex items-center justify-center p-1 md:p-1.5 shadow-md">
            <Cpu className="w-full h-full text-black" />
          </div>
          <span className="font-bold text-white text-lg md:text-xl tracking-tight leading-none font-sans">
            GoldCrusher
          </span>
        </Link>

        {/* Global Nav - Desktop */}
        <div className="hidden md:flex items-center gap-10">
          {[
            { name: "Products", href: "/products" },
            { name: "Dashboard", href: "/dashboard" },
            { name: "Indicators", href: "/indicators" },
            { name: "Blog", href: "/blog" }
          ].map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-gray-400 hover:text-white text-sm font-medium transition-colors font-sans"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-6">
          <a 
            href="https://wa.me/6289605508308?text=Hi, I'm interested in GoldCrusher V6." 
            target="_blank"
            className={cn(
               buttonVariants({ variant: "default", size: "sm" }),
               "bg-white text-black hover:bg-gray-200 transition-all font-bold rounded-md px-3 md:px-6 border-none text-[10px] md:text-xs h-9"
            )}
          >
            Get Started
          </a>
          
          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden text-white hover:bg-white/5 rounded-md h-9 w-9"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="w-5 h-5 md:w-6 md:h-6" />
          </Button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-16 left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-6 md:hidden animate-in fade-in slide-in-from-top-4 duration-300">
          {[
            { name: "Products", href: "/products" },
            { name: "Dashboard", href: "/dashboard" },
            { name: "Indicators", href: "/indicators" },
            { name: "Blog", href: "/blog" }
          ].map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-gray-300 hover:text-white text-lg font-bold tracking-tight font-sans transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
