import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../utils/cn';

interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface TransitionPanelProps {
  tabs: Tab[];
  className?: string;
}

export function TransitionPanel({ tabs, className }: TransitionPanelProps) {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  return (
    <div className={cn("w-full max-w-3xl mx-auto", className)}>
      <div className="flex space-x-2 p-1 bg-[var(--color-deep-green)]/5 dark:bg-white/5 rounded-2xl mb-8 backdrop-blur-sm border border-[var(--color-deep-green)]/10 dark:border-white/10">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "relative w-full px-4 py-3 text-sm font-medium rounded-xl transition-colors duration-200 outline-none",
              activeTab === tab.id 
                ? "text-[var(--color-deep-green)] dark:text-[var(--color-deep-green)]" 
                : "text-[var(--color-forest-green)] hover:text-[var(--color-deep-green)] dark:text-white/60 dark:hover:text-white"
            )}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="active-tab"
                className="absolute inset-0 bg-[var(--color-adventure-yellow)] rounded-xl shadow-sm"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="relative overflow-hidden bg-white/40 dark:bg-[var(--color-deep-green)]/40 rounded-3xl p-8 shadow-xl border border-[var(--color-deep-green)]/10 dark:border-white/10 backdrop-blur-sm min-h-[300px]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
            transition={{ type: "spring", bounce: 0, duration: 0.5 }}
            className="w-full"
          >
            {tabs.find((t) => t.id === activeTab)?.content}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
