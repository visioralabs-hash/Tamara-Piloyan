"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const blur = useTransform(scrollYProgress, [0, 0.5], ["blur(0px)", "blur(20px)"]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section ref={containerRef} className="relative h-[150vh] w-full bg-black">
      <motion.div 
        style={{ scale, opacity, filter: blur, y }}
        className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden"
      >
        <video 
          src="/works/demo.mp4" 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale-[30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black" />
        
        <div className="relative text-center px-4 max-w-5xl z-10">
          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-heading text-[12vw] font-black leading-[0.9] tracking-tighter uppercase pointer-events-none"
          >
            Tamara <span className="text-white/20 outline-text">Piloyan</span>
          </motion.h1>
          
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-8 overflow-hidden"
          >
            <p className="text-muted text-lg md:text-2xl font-light tracking-[0.2em] uppercase">
              Creative Strategist & AI Producer
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="absolute bottom-[-20vh] left-1/2 -translate-x-1/2 flex flex-col items-center"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] text-muted mb-4">Explore Series</span>
            <div className="w-[1px] h-20 bg-muted/30" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
