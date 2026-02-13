import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';
import clsx from 'clsx';

interface EventCardProps {
  title: string;
  society: string;
  date: string;
  time: string;
  location: string;
  capacity: number;
  registered: number;
  status: 'upcoming' | 'ongoing' | 'completed';
  image?: string;
}

const statusConfig = {
  upcoming: {
    color: 'bg-cyan-500',
    text: 'text-cyan-500 dark:text-cyan-400',
    bg: 'bg-cyan-500/10',
    label: 'Upcoming',
    pulse: true,
  },
  ongoing: {
    color: 'bg-emerald-500',
    text: 'text-emerald-500 dark:text-emerald-400',
    bg: 'bg-emerald-500/10',
    label: 'Live Now',
    pulse: true,
  },
  completed: {
    color: 'bg-gray-500',
    text: 'text-gray-500 dark:text-gray-400',
    bg: 'bg-gray-500/10',
    label: 'Completed',
    pulse: false,
  },
};

export default function EventCard({
  title,
  society,
  date,
  time,
  location,
  capacity,
  registered,
  status,
}: EventCardProps) {
  const statusCfg = statusConfig[status];
  const fillPercentage = Math.min((registered / capacity) * 100, 100);

  return (
    <motion.div
      className={clsx(
        'rounded-3xl backdrop-blur-xl border overflow-hidden',
        'bg-white/10 dark:bg-black/15',
        'border-white/20 dark:border-white/10',
        'shadow-glass dark:shadow-glass-dark',
        'transition-all duration-300 ease-out group',
        'hover:shadow-card-hover dark:hover:shadow-card-hover-dark',
        'neon-border relative'
      )}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
    >
      {/* Top gradient accent */}
      <div className="h-1.5 w-full bg-gradient-neon" />

      <div className="p-6">
        {/* Status badge */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            {society}
          </span>
          <span
            className={clsx(
              'flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full',
              statusCfg.bg,
              statusCfg.text
            )}
          >
            {statusCfg.pulse && (
              <span className="relative flex h-2 w-2">
                <span
                  className={clsx(
                    'animate-ping absolute inline-flex h-full w-full rounded-full opacity-75',
                    statusCfg.color
                  )}
                />
                <span
                  className={clsx(
                    'relative inline-flex rounded-full h-2 w-2',
                    statusCfg.color
                  )}
                />
              </span>
            )}
            {statusCfg.label}
          </span>
        </div>

        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{title}</h3>

        {/* Event details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <Calendar className="w-4 h-4 text-neon-cyan" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <Clock className="w-4 h-4 text-neon-purple" />
            <span>{time}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <MapPin className="w-4 h-4 text-neon-cyan" />
            <span>{location}</span>
          </div>
        </div>

        {/* Capacity bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-gray-500 dark:text-gray-400 flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              {registered}/{capacity} registered
            </span>
            <span
              className={clsx(
                'font-semibold',
                fillPercentage >= 90
                  ? 'text-red-500'
                  : fillPercentage >= 70
                  ? 'text-amber-500'
                  : 'text-emerald-500'
              )}
            >
              {Math.round(fillPercentage)}%
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-gray-200/50 dark:bg-gray-700/50 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-neon"
              initial={{ width: 0 }}
              animate={{ width: `${fillPercentage}%` }}
              transition={{ duration: 1.5, ease: 'easeOut', delay: 0.2 }}
            />
          </div>
        </div>

        {/* Register button */}
        <motion.button
          className={clsx(
            'w-full py-3 rounded-2xl text-sm font-semibold',
            'bg-gradient-neon text-white',
            'transition-all duration-300 btn-glow',
            'disabled:opacity-50 disabled:cursor-not-allowed'
          )}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          disabled={status === 'completed' || fillPercentage >= 100}
        >
          {status === 'completed'
            ? 'Event Ended'
            : fillPercentage >= 100
            ? 'Fully Booked'
            : 'Register Now'}
        </motion.button>
      </div>
    </motion.div>
  );
}
