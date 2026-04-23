"use client";

import { motion } from "framer-motion";

export function GradientTitle({ text, className = "" }: { text: string, className?: string }) {
  return (
    <motion.h1 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={`text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-linear-to-b from-white to-white/40 glow-text ${className}`}
    >
      {text}
    </motion.h1>
  );
}
