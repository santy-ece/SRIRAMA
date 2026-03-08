import React from 'react';
import { motion } from 'motion/react';
import { Target, Zap, GitMerge, Cpu, Code } from 'lucide-react';
import { ThemeToggle } from './components/ThemeToggle';
import { ScrollExpansionHero } from './components/ScrollExpansionHero';
import { Timeline } from './components/Timeline';
import { TransitionPanel } from './components/TransitionPanel';

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-100px' }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--color-icy-blue)] dark:bg-slate-950 font-sans selection:bg-[var(--color-adventure-yellow)] selection:text-[var(--color-deep-green)] transition-colors duration-300">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 mix-blend-difference text-white">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="font-mono text-sm tracking-widest uppercase font-bold">
            Sri Rama Model
          </div>
          <ThemeToggle />
        </div>
      </nav>

      {/* Hero Section */}
      <ScrollExpansionHero />

      {/* About the Model */}
      <section className="py-24 md:py-32 px-6 bg-[var(--color-icy-blue)] dark:bg-slate-950 text-[var(--color-deep-green)] dark:text-slate-200 transition-colors duration-300">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="font-serif text-4xl md:text-5xl mb-8 dark:text-white">About the Model</h2>
            <div className="prose prose-lg prose-slate max-w-none">
              <p className="text-xl leading-relaxed text-[var(--color-forest-green)] dark:text-slate-300 mb-6">
                As young engineers, you are tasked with building the future. But technical brilliance alone isn't enough to drive true innovation. The Sri Rama Integrated Leadership Model translates the transformational leadership qualities of Lord Rama—integrity, adaptability, synergy, and empathy—into actionable strategies for today's engineering challenges.
              </p>
              <p className="text-xl leading-relaxed text-[var(--color-forest-green)] dark:text-slate-300 font-medium">
                It is a blueprint for transitioning from a skilled individual contributor to a visionary engineering leader.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* The Four Pillars */}
      <section id="framework" className="py-24 md:py-32 px-6 bg-[var(--color-forest-green)] dark:bg-slate-900 text-[var(--color-icy-blue)] transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-10">
              <h2 className="font-serif text-4xl md:text-6xl mb-6 text-[var(--color-adventure-yellow)]">The Four Pillars</h2>
              <p className="font-mono text-sm tracking-widest uppercase opacity-80">of the Framework</p>
            </div>
          </FadeIn>

          <Timeline />
        </div>
      </section>

      {/* Interactive Example: Samanvaya */}
      <section className="py-24 md:py-32 px-6 bg-white dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl mb-6 text-[var(--color-deep-green)] dark:text-white">Samanvaya in Practice</h2>
              <p className="font-mono text-sm tracking-widest uppercase text-[var(--color-forest-green)] dark:text-slate-400">Synergy Across the Stack</p>
            </div>
          </FadeIn>

          <TransitionPanel 
            tabs={[
              {
                id: 'hardware',
                label: 'Hardware Perspective',
                content: (
                  <div className="space-y-6">
                    <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-xl flex items-center justify-center mb-6">
                      <Cpu className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-serif text-[var(--color-deep-green)] dark:text-white">Physical Architecture</h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      Hardware engineers must design with the software constraints in mind. It's not just about raw compute power; it's about providing the right interfaces, managing thermal limits, and ensuring the physical system can gracefully handle the demands of the software layer.
                    </p>
                    <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-amber-500" /> Power efficiency and thermal management</li>
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-amber-500" /> Sensor integration and signal integrity</li>
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-amber-500" /> Real-time processing capabilities</li>
                    </ul>
                  </div>
                )
              },
              {
                id: 'software',
                label: 'Software Perspective',
                content: (
                  <div className="space-y-6">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center mb-6">
                      <Code className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-serif text-[var(--color-deep-green)] dark:text-white">Logical Architecture</h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      Software engineers must respect the physical constraints of the hardware. Writing efficient, optimized code that doesn't unnecessarily drain battery or max out CPU cycles is a form of empathy towards the hardware team and the end-user.
                    </p>
                    <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Memory-safe operations and garbage collection</li>
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Asynchronous processing to prevent blocking</li>
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Graceful degradation on resource limits</li>
                    </ul>
                  </div>
                )
              }
            ]}
          />
        </div>
      </section>

      {/* Actionable Takeaways */}
      <section className="py-24 md:py-32 px-6 bg-[var(--color-adventure-yellow)] dark:bg-amber-900/20 text-[var(--color-deep-green)] dark:text-slate-200 transition-colors duration-300">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl mb-6 dark:text-white">Actionable Takeaways</h2>
              <p className="font-mono text-sm tracking-widest uppercase opacity-80">For the Young Engineer</p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8">
            <FadeIn delay={0.1}>
              <div className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm p-8 rounded-3xl h-full border border-[var(--color-deep-green)]/10 dark:border-white/10">
                <div className="w-12 h-12 bg-[var(--color-deep-green)] dark:bg-amber-500/20 text-[var(--color-adventure-yellow)] dark:text-amber-400 rounded-full flex items-center justify-center mb-6">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-2xl mb-4 dark:text-white">Define Your "Dharma"</h3>
                <p className="text-[var(--color-forest-green)] dark:text-slate-300 leading-relaxed">
                  Write down the ethical non-negotiables for your current project. Ensure your work aligns with a higher purpose and serves the greater good.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm p-8 rounded-3xl h-full border border-[var(--color-deep-green)]/10 dark:border-white/10">
                <div className="w-12 h-12 bg-[var(--color-deep-green)] dark:bg-amber-500/20 text-[var(--color-adventure-yellow)] dark:text-amber-400 rounded-full flex items-center justify-center mb-6">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-2xl mb-4 dark:text-white">Embrace Constraints</h3>
                <p className="text-[var(--color-forest-green)] dark:text-slate-300 leading-relaxed">
                  Next time you face a hardware or memory limitation, view it as a challenge to write cleaner, more efficient code rather than a roadblock.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm p-8 rounded-3xl h-full border border-[var(--color-deep-green)]/10 dark:border-white/10">
                <div className="w-12 h-12 bg-[var(--color-deep-green)] dark:bg-amber-500/20 text-[var(--color-adventure-yellow)] dark:text-amber-400 rounded-full flex items-center justify-center mb-6">
                  <GitMerge className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-2xl mb-4 dark:text-white">Cross-Pollinate Skills</h3>
                <p className="text-[var(--color-forest-green)] dark:text-slate-300 leading-relaxed">
                  Take time to understand the challenges of the teams you work with. If you are a software person, learn the basics of the hardware architecture your code runs on.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--color-deep-green)] dark:bg-slate-950 text-[var(--color-icy-blue)] dark:text-slate-400 py-12 px-6 text-center border-t border-white/10 dark:border-slate-800 transition-colors duration-300">
        <p className="font-mono text-sm opacity-60">
          The Sri Rama Integrated Leadership Model • Engineering with Purpose
        </p>
      </footer>
    </div>
  );
}
