import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Brain,
  Zap,
  Star,
  ChevronRight,
  RefreshCw,
  ThumbsUp,
  ThumbsDown,
  BookOpen,
  Code,
  Palette,
  Trophy,
} from 'lucide-react';
import clsx from 'clsx';
import GlassCard from '../components/GlassCard';
import PageTransition from '../components/PageTransition';

const recommendations = [
  {
    id: 1,
    title: 'Coding Society',
    reason: 'Based on your interest in technology and programming',
    match: 95,
    icon: Code,
    color: '#00f5ff',
  },
  {
    id: 2,
    title: 'AI Research Group',
    reason: 'You attended 3 AI/ML workshops recently',
    match: 88,
    icon: Brain,
    color: '#a855f7',
  },
  {
    id: 3,
    title: 'Entrepreneurship Cell',
    reason: 'Your profile shows leadership and business interests',
    match: 76,
    icon: Zap,
    color: '#f59e0b',
  },
  {
    id: 4,
    title: 'Photography Society',
    reason: 'Popular among students with similar interests',
    match: 65,
    icon: Palette,
    color: '#10b981',
  },
];

const aiInsights = [
  {
    id: 1,
    title: 'Peak Activity Period',
    description: 'Most society events happen between 2-6 PM on weekdays. Plan accordingly!',
    icon: Zap,
  },
  {
    id: 2,
    title: 'Trending Topic',
    description: 'AI & Machine Learning societies saw 45% growth this semester.',
    icon: Brain,
  },
  {
    id: 3,
    title: 'Your Engagement',
    description: "You're in the top 15% of most active members across all societies.",
    icon: Trophy,
  },
  {
    id: 4,
    title: 'Recommended Reading',
    description: 'Check out the new resources shared by the Coding Society.',
    icon: BookOpen,
  },
];

export default function AI() {
  const [isRegenerating, setIsRegenerating] = useState(false);

  const handleRegenerate = () => {
    setIsRegenerating(true);
    setTimeout(() => setIsRegenerating(false), 2000);
  };

  return (
    <PageTransition>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <motion.h1
            className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            AI <span className="text-gradient">Recommendations</span>{' '}
            <motion.span
              className="inline-block"
              animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              ✨
            </motion.span>
          </motion.h1>
          <motion.p
            className="text-gray-500 dark:text-gray-400 mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Personalized suggestions powered by SocietyHub AI
          </motion.p>
        </div>

        {/* Main AI Card with Sparkle Animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div
            className={clsx(
              'relative rounded-3xl overflow-hidden',
              'backdrop-blur-xl border',
              'bg-white/10 dark:bg-black/15',
              'border-white/20 dark:border-white/10',
              'shadow-glass dark:shadow-glass-dark',
              'p-8'
            )}
          >
            {/* Sparkle particles */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  top: `${15 + Math.random() * 70}%`,
                  left: `${10 + Math.random() * 80}%`,
                }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0.5, 1.2, 0.5],
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              >
                <Sparkles className="w-4 h-4 text-neon-cyan/40" />
              </motion.div>
            ))}

            {/* Gradient orbs */}
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-neon-cyan/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-neon-purple/10 rounded-full blur-3xl" />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-neon flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Your Personalized Feed
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Based on your activity, interests, and peer connections
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {recommendations.map((rec, index) => (
                  <motion.div
                    key={rec.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className={clsx(
                      'flex items-center gap-4 p-4 rounded-2xl',
                      'bg-white/10 dark:bg-white/5 border border-white/10',
                      'hover:bg-white/20 dark:hover:bg-white/10',
                      'transition-all duration-300 cursor-pointer group'
                    )}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${rec.color}15` }}
                    >
                      <rec.icon className="w-5 h-5" style={{ color: rec.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        {rec.title}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                        {rec.reason}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        <span className="text-xs font-bold text-gray-700 dark:text-gray-200">
                          {rec.match}%
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-neon-cyan transition-colors" />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-3">
                <motion.button
                  onClick={handleRegenerate}
                  className={clsx(
                    'flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold',
                    'bg-gradient-neon text-white btn-glow'
                  )}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={isRegenerating}
                >
                  <motion.div
                    animate={isRegenerating ? { rotate: 360 } : { rotate: 0 }}
                    transition={
                      isRegenerating
                        ? { duration: 1, repeat: Infinity, ease: 'linear' }
                        : {}
                    }
                  >
                    <RefreshCw className="w-4 h-4" />
                  </motion.div>
                  {isRegenerating ? 'Regenerating...' : 'Regenerate'}
                </motion.button>
                <motion.button
                  className="p-2.5 rounded-2xl glass hover:shadow-neon-glow transition-shadow"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ThumbsUp className="w-4 h-4 text-emerald-500" />
                </motion.button>
                <motion.button
                  className="p-2.5 rounded-2xl glass hover:shadow-neon-glow transition-shadow"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ThumbsDown className="w-4 h-4 text-red-500" />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* AI Insights Grid */}
        <div>
          <motion.h2
            className="text-xl font-bold text-gray-900 dark:text-white mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            AI Insights
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {aiInsights.map((insight, index) => (
              <motion.div
                key={insight.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
              >
                <GlassCard className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-neon flex items-center justify-center flex-shrink-0">
                    <insight.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      {insight.title}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                      {insight.description}
                    </p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
