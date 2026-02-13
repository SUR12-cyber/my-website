import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Users } from 'lucide-react';
import clsx from 'clsx';

interface SocietyCardProps {
  name: string;
  description: string;
  members: number;
  category: string;
  color: string;
  icon?: string;
}

export default function SocietyCard({ name, description, members, category, color }: SocietyCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['12deg', '-12deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-12deg', '12deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="perspective-1000">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={clsx(
          'rounded-3xl backdrop-blur-xl border cursor-pointer',
          'bg-white/10 dark:bg-black/15',
          'border-white/20 dark:border-white/10',
          'shadow-glass dark:shadow-glass-dark',
          'transition-shadow duration-300 ease-out',
          'hover:shadow-card-hover dark:hover:shadow-card-hover-dark',
          'overflow-hidden relative group'
        )}
      >
        {/* Gradient top bar */}
        <div
          className="h-2 w-full"
          style={{ background: `linear-gradient(135deg, ${color}, ${color}88)` }}
        />

        {/* Glow overlay on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${color}15, transparent 70%)`,
          }}
        />

        <div className="p-6" style={{ transform: 'translateZ(30px)' }}>
          {/* Category badge */}
          <span
            className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4"
            style={{
              backgroundColor: `${color}15`,
              color: color,
            }}
          >
            {category}
          </span>

          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{name}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">
            {description}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <Users className="w-4 h-4" />
              <span>{members} members</span>
            </div>

            <motion.button
              className={clsx(
                'px-4 py-2 rounded-2xl text-sm font-semibold text-white',
                'transition-all duration-300 btn-glow'
              )}
              style={{ background: `linear-gradient(135deg, ${color}, ${color}cc)` }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Join
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
