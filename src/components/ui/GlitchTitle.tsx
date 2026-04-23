"use client";

import { motion } from "framer-motion";

export function GlitchTitle({ text }: { text: string }) {
  return (
    <div className="relative group select-none">
      <h1 className="text-7xl md:text-9xl lg:text-[10rem] font-black tracking-tighter text-transparent bg-clip-text bg-linear-to-r from-cyan-400 via-white to-purple-500 glow-text font-mono relative z-10">
        {text}
      </h1>
      
      {/* Glitch duplication 1 */}
      <motion.span
        className="absolute top-0 left-0 w-full text-7xl md:text-9xl lg:text-[10rem] font-black tracking-tighter text-red-500/30 font-mono pointer-events-none mix-blend-screen"
        initial={{ x: 0, opacity: 0 }}
        animate={{ 
          x: [-2, 2, -2], 
          opacity: [0, 0.5, 0],
          clipPath: [
            "inset(0 0 50% 0)", 
            "inset(40% 0 10% 0)", 
            "inset(0 0 50% 0)"
          ] 
        }}
        transition={{ duration: 0.2, repeat: Infinity, repeatType: "mirror" }}
      >
        {text}
      </motion.span>
      
      {/* Glitch duplication 2 */}
      <motion.span
        className="absolute top-0 left-0 w-full text-7xl md:text-9xl lg:text-[10rem] font-black tracking-tighter text-cyan-500/30 font-mono pointer-events-none mix-blend-screen"
        initial={{ x: 0, opacity: 0 }}
        animate={{ 
          x: [2, -2, 2], 
          opacity: [0, 0.5, 0],
          clipPath: [
            "inset(50% 0 0 0)", 
            "inset(10% 0 40% 0)", 
            "inset(50% 0 0 0)"
          ] 
        }}
        transition={{ duration: 0.15, repeat: Infinity, repeatType: "mirror" }}
      >
        {text}
      </motion.span>
    </div>
  );
}
