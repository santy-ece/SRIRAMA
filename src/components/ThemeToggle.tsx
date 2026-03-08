import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sun, Moon } from 'lucide-react';
import { cn } from '../utils/cn';

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className={cn(
        "relative flex h-10 w-20 items-center rounded-full p-1 transition-colors duration-300",
        isDark ? "bg-slate-800" : "bg-sky-200"
      )}
    >
      <motion.div
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm",
          isDark ? "text-slate-800" : "text-amber-500"
        )}
        layout
        transition={{ type: "spring", stiffness: 700, damping: 30 }}
        animate={{
          x: isDark ? 40 : 0,
        }}
      >
        <motion.div
          initial={false}
          animate={{
            rotate: isDark ? 360 : 0,
            scale: isDark ? 0 : 1,
            opacity: isDark ? 0 : 1
          }}
          transition={{ duration: 0.3 }}
          className="absolute"
        >
          <Sun className="h-5 w-5" />
        </motion.div>
        
        <motion.div
          initial={false}
          animate={{
            rotate: isDark ? 0 : -360,
            scale: isDark ? 1 : 0,
            opacity: isDark ? 1 : 0
          }}
          transition={{ duration: 0.3 }}
          className="absolute"
        >
          <Moon className="h-5 w-5" />
        </motion.div>
      </motion.div>
    </button>
  );
}
