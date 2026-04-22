"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative bg-black pt-40 pb-20 px-10 overflow-hidden">
      <div className="noise-overlay" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-6xl mx-auto text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-heading text-5xl md:text-[6vw] font-black tracking-tighter uppercase leading-tight mb-12"
        >
          Let's build something <br />
          <span className="text-white/20 outline-text">Extraordinary</span>
        </motion.h2>

        <motion.a 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="mailto:tamarapiloyan1@gmail.com"
          className="inline-block glass px-12 py-6 rounded-full text-lg font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-colors duration-500"
        >
          Get in Touch
        </motion.a>

        <div className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-10 items-end text-muted text-[10px] uppercase tracking-[0.3em] font-bold">
          <div className="text-left">
            <p>&copy; 2026 Tamara Piloyan</p>
          </div>
          <div className="flex justify-center gap-6">
            <a href="https://www.linkedin.com/in/tamara-piloyan" target="_blank" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
          <div className="text-right">
            <p>Made with Passion & AI</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
