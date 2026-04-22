"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Play, X } from "lucide-react";

const PROJECTS = [
  { id: "porsche", title: "Porsche", type: "Commercial", video: "/works/porsche.mp4" },
  { id: "burger-king", title: "Burger King", type: "Commercial", video: "/works/burger-king.mp4" },
  { id: "jordan", title: "Jordan", type: "Commercial", video: "/works/jordan.mp4" },
  { id: "burgroom", title: "Burgroom", type: "AI Experience", video: "/works/burgroom.mp4" },
  { id: "ai-ugc", title: "AI UGC", type: "Generative Content", video: "/works/ai-ugc.mp4" },
  { id: "flashsport", title: "Flash Sport", type: "Sports Commercial", video: "/works/flashsport.mp4" },
  { id: "meta-ads", title: "Meta Ads", type: "Paid Social", video: "/works/meta-ads.mp4" },
];

function ProjectCard({ project, index }: { project: any; index: number }) {
  const cardRef = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1.1]);

  return (
    <div ref={cardRef} className="relative min-h-screen flex items-center justify-center py-20 px-10 overflow-hidden">
      <motion.div 
        style={{ y, opacity, scale }}
        className="relative aspect-video w-full max-w-5xl group cursor-pointer overflow-hidden rounded-lg glass"
        onClick={() => setIsModalOpen(true)}
      >
        <video 
          src={project.video}
          muted
          loop
          playsInline
          autoPlay
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors pointer-events-none" />
        
        <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-16 h-16 rounded-full border border-white flex items-center justify-center backdrop-blur-md">
            <Play size={24} fill="white" />
          </div>
          <span className="mt-4 uppercase text-[10px] tracking-[0.3em] font-bold">Open Experience</span>
        </div>

        <div className="absolute bottom-10 left-10 text-left">
          <h3 className="font-heading text-6xl font-black italic tracking-tighter uppercase mb-2">{project.title}</h3>
          <p className="text-sm uppercase tracking-widest text-white/60">{project.type}</p>
        </div>
      </motion.div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[200] background-black flex items-center justify-center p-4 md:p-10"
        >
          <div 
            className="absolute inset-0 bg-black/90 backdrop-blur-2xl"
            onClick={() => setIsModalOpen(false)}
          />
          <button 
            className="absolute top-10 right-10 text-white hover:rotate-90 transition-transform p-2 bg-white/10 rounded-full"
            onClick={() => setIsModalOpen(false)}
          >
            <X size={32} />
          </button>
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative w-full h-full max-w-7xl max-h-[80vh] rounded-2xl overflow-hidden glass"
          >
            <video 
              src={project.video}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-contain"
            />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

export default function Works() {
  return (
    <section className="relative z-10 bg-black">
      <div className="max-w-[1920px] mx-auto">
        {PROJECTS.map((project, idx) => (
          <ProjectCard key={project.id} project={project} index={idx} />
        ))}
      </div>
    </section>
  );
}
