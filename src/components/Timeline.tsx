import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Shield, Mountain, Network, Heart } from 'lucide-react';
import { cn } from '../utils/cn';

const PILLARS = [
  {
    title: "Dharma",
    subtitle: "Ethical & Purpose-Driven Engineering",
    description: "Rama's unwavering commitment to truth and righteousness (dharma) serves as the ultimate benchmark for ethical decision-making. In the engineering world, Dharma translates to building technology that serves the greater good without compromising safety or integrity.",
    application: "As technology scales, ethical engineering becomes non-negotiable. Whether you are ensuring transparent and secure transactions on a decentralised blockchain network, actively reducing algorithmic bias in machine learning models, or designing life-changing assistive technologies for individuals with severe mobility impairments, your work must be grounded in user safety and moral responsibility.",
    icon: Shield
  },
  {
    title: "Dheerthi",
    subtitle: "Resourceful Adaptability & Resilience",
    description: "Stripped of his kingdom and resources, Rama adapted to the forest, ultimately building a bridge across the ocean using only the materials and allies available to him. Engineers rarely work under perfect conditions. Budgets are tight, computing power is limited, and deadlines are strict.",
    application: "This is the art of doing more with less. It's the resilience required to debug complex hardware integrations or the ingenuity needed to optimise heavy signal processing algorithms so they run flawlessly on resource-constrained embedded systems. Like Rama in the forest, a great engineer can take basic components and architect highly efficient edge-AI solutions.",
    icon: Mountain
  },
  {
    title: "Samanvaya",
    subtitle: "Inclusive Synergy & Teamwork",
    description: "Rama did not win the war alone; he empowered a highly diverse coalition—from the Vanara army to Vibhishana—valuing each member's unique strengths. Modern engineering is deeply interdisciplinary. No single engineer can master every layer of the tech stack.",
    application: "A successful project requires seamless integration of diverse talents and technologies. Just as a robust physical system requires perfect harmony between analogue electronics and precise digital logic, a successful project requires hardware developers, software engineers, and data scientists to communicate and build as a unified front.",
    icon: Network
  },
  {
    title: "Karuna",
    subtitle: "Empathy & User-Centric Design",
    description: "Rama led with profound empathy, understanding the pain points of his subjects and allies alike, ensuring his reign (Ram Rajya) brought prosperity to all. Technology is useless if it doesn't solve real human problems. The best engineers don't just write code or solder circuits; they deeply understand the end-user.",
    application: "Leadership means stepping into the shoes of the people who will use your products. It means designing intuitive interfaces, ensuring accessibility, and building robust architectures (like secure ARM-based systems) that won't fail the user when they need them most.",
    icon: Heart
  }
];

export function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="relative max-w-5xl mx-auto py-20 px-6">
      {/* Vertical Line */}
      <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-[var(--color-icy-blue)]/20 dark:bg-white/10 transform -translate-x-1/2 rounded-full overflow-hidden">
        <motion.div 
          style={{ height }}
          className="w-full bg-[var(--color-adventure-yellow)] origin-top"
        />
      </div>

      <div className="space-y-24">
        {PILLARS.map((pillar, index) => {
          const isEven = index % 2 === 0;
          const Icon = pillar.icon;
          
          return (
            <div key={index} className="relative flex items-center justify-between md:justify-normal group">
              {/* Dot */}
              <div className="absolute left-8 md:left-1/2 w-12 h-12 bg-[var(--color-deep-green)] border-4 border-[var(--color-icy-blue)]/20 dark:border-white/10 rounded-full transform -translate-x-1/2 flex items-center justify-center z-10 group-hover:border-[var(--color-adventure-yellow)] transition-colors duration-300">
                <Icon className="w-5 h-5 text-[var(--color-icy-blue)]/50 group-hover:text-[var(--color-adventure-yellow)] transition-colors duration-300" />
              </div>

              {/* Content */}
              <motion.div 
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                className={cn(
                  "w-[calc(100%-5rem)] md:w-[calc(50%-3rem)]",
                  isEven ? "ml-auto md:ml-0 md:mr-auto md:text-right" : "ml-auto"
                )}
              >
                <div className="bg-[var(--color-deep-green)] p-8 rounded-3xl shadow-xl border border-white/5 backdrop-blur-sm">
                  <h3 className="font-serif text-3xl mb-2 text-white">{pillar.title}</h3>
                  <p className="font-mono text-sm text-[var(--color-adventure-yellow)] mb-6 uppercase tracking-wider">{pillar.subtitle}</p>
                  <p className="text-[var(--color-icy-blue)]/80 mb-6 leading-relaxed text-left">
                    {pillar.description}
                  </p>
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/10 text-left">
                    <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--color-adventure-yellow)] mb-3">The Application</h4>
                    <p className="text-sm leading-relaxed text-[var(--color-icy-blue)]/90">
                      {pillar.application}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
