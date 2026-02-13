import { motion } from 'framer-motion';
import clsx from 'clsx';
import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  neonBorder?: boolean;
  padding?: string;
}

export default function GlassCard({
  children,
  className = '',
  hover = true,
  neonBorder = false,
  padding = 'p-6',
}: GlassCardProps) {
  return (
    <motion.div
      className={clsx(
        'rounded-3xl backdrop-blur-xl border',
        'bg-white/10 dark:bg-black/15',
        'border-white/20 dark:border-white/10',
        'shadow-glass dark:shadow-glass-dark',
        'transition-all duration-300 ease-out',
        neonBorder && 'neon-border',
        padding,
        className
      )}
      whileHover={
        hover
          ? {
              scale: 1.02,
              y: -4,
              transition: { duration: 0.3, ease: 'easeOut' },
            }
          : undefined
      }
    >
      {children}
    </motion.div>
  );
}
