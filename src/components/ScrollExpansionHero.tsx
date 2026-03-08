import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function ScrollExpansionHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.5, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div ref={containerRef} className="relative h-[200vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-[var(--color-deep-green)] flex items-center justify-center">
        <motion.div 
          style={{ scale, opacity }}
          className="absolute inset-0 origin-center flex items-center justify-center"
        >
          <div className="w-[80vw] h-[60vh] md:w-[60vw] md:h-[70vh] rounded-[3rem] overflow-hidden relative shadow-2xl border border-white/10">
            <img 
              src="https://picsum.photos/seed/blueprint-mandala/1920/1080?blur=2" 
              alt="Blueprint Mandala" 
              className="w-full h-full object-cover opacity-40 mix-blend-overlay"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-deep-green)] via-transparent to-transparent" />
          </div>
        </motion.div>

        <motion.div 
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] tracking-tight mb-8 text-white">
              Engineering with <span className="text-[var(--color-adventure-yellow)] italic">Purpose</span>.<br />
              Leading with <span className="text-[var(--color-adventure-yellow)] italic">Integrity</span>.
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl max-w-3xl mx-auto text-[var(--color-icy-blue)]/80 mb-12 leading-relaxed"
          >
            Ancient wisdom for the modern tech landscape. Discover the Sri Rama Integrated Leadership Model—a framework designed to help young engineers build resilient systems, lead diverse teams, and navigate the ethical complexities of tomorrow's technology.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            <a 
              href="#framework" 
              className="inline-flex items-center gap-2 bg-[var(--color-adventure-yellow)] text-[var(--color-deep-green)] px-8 py-4 rounded-full font-mono text-sm font-bold uppercase tracking-wider hover:bg-white transition-colors"
            >
              Explore the Framework
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
