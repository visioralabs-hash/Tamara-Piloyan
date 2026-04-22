"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-[100] flex justify-between items-center px-10 py-8 mix-blend-difference"
    >
      <div className="font-heading font-extrabold text-2xl tracking-tight text-white uppercase italic">
        T.P.
      </div>
      <div className="flex gap-10">
        <a 
          href="https://www.linkedin.com/in/tamara-piloyan" 
          target="_blank" 
          className="text-white uppercase font-medium text-xs tracking-widest hover:opacity-60 transition-opacity"
        >
          LinkedIn
        </a>
        <a 
          href="mailto:tamarapiloyan1@gmail.com"
          className="text-white uppercase font-medium text-xs tracking-widest hover:opacity-60 transition-opacity"
        >
          Contact
        </a>
      </div>
    </motion.nav>
  );
}
