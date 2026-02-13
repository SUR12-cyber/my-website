import { motion } from 'framer-motion';
import clsx from 'clsx';
import { useCountUp } from '../hooks/useCountUp';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: number;
  suffix?: string;
  icon: LucideIcon;
  trend?: { value: number; isUp: boolean };
  color: 'cyan' | 'purple' | 'emerald' | 'amber';
  delay?: number;
}

const colorMap = {
  cyan: {
    iconBg: 'bg-cyan-500/10 dark:bg-cyan-400/10',
    iconColor: 'text-cyan-500 dark:text-cyan-400',
    glow: 'group-hover:shadow-neon-cyan',
  },
  purple: {
    iconBg: 'bg-purple-500/10 dark:bg-purple-400/10',
    iconColor: 'text-purple-500 dark:text-purple-400',
    glow: 'group-hover:shadow-neon-purple',
  },
  emerald: {
    iconBg: 'bg-emerald-500/10 dark:bg-emerald-400/10',
    iconColor: 'text-emerald-500 dark:text-emerald-400',
    glow: 'group-hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]',
  },
  amber: {
    iconBg: 'bg-amber-500/10 dark:bg-amber-400/10',
    iconColor: 'text-amber-500 dark:text-amber-400',
    glow: 'group-hover:shadow-[0_0_20px_rgba(245,158,11,0.3)]',
  },
};

export default function StatCard({ title, value, suffix = '', icon: Icon, trend, color, delay = 0 }: StatCardProps) {
  const animatedValue = useCountUp(value, 2000);
  const colors = colorMap[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="group"
    >
      <div
        className={clsx(
          'rounded-3xl backdrop-blur-xl border p-6',
          'bg-white/10 dark:bg-black/15',
          'border-white/20 dark:border-white/10',
          'shadow-glass dark:shadow-glass-dark',
          'transition-all duration-300 ease-out',
          'hover:scale-[1.03] hover:-translate-y-1',
          colors.glow
        )}
      >
        <div className="flex items-start justify-between mb-4">
          <div
            className={clsx(
              'w-12 h-12 rounded-2xl flex items-center justify-center',
              colors.iconBg
            )}
          >
            <Icon className={clsx('w-6 h-6', colors.iconColor)} />
          </div>
          {trend && (
            <span
              className={clsx(
                'text-xs font-semibold px-2 py-1 rounded-full',
                trend.isUp
                  ? 'bg-emerald-500/10 text-emerald-500 dark:text-emerald-400'
                  : 'bg-red-500/10 text-red-500 dark:text-red-400'
              )}
            >
              {trend.isUp ? '↑' : '↓'} {trend.value}%
            </span>
          )}
        </div>

        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
          {title}
        </p>

        <p className="text-3xl font-bold text-gray-900 dark:text-white">
          {animatedValue.toLocaleString()}
          {suffix && <span className="text-lg ml-1 text-gray-400">{suffix}</span>}
        </p>
      </div>
    </motion.div>
  );
}
