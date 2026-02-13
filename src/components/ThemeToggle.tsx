import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative w-12 h-12 rounded-2xl glass flex items-center justify-center
                 hover:shadow-neon-glow transition-shadow duration-300 overflow-hidden"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle theme"
    >
      <AnimatePresence mode="wait">
        {isDark ? (
          <motion.div
            key="moon"
            initial={{ y: 20, opacity: 0, rotate: -90 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: -20, opacity: 0, rotate: 90 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          >
            <Moon className="w-5 h-5 text-neon-purple" />
          </motion.div>
        ) : (
          <motion.div
            key="sun"
            initial={{ y: -20, opacity: 0, rotate: 90 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: 20, opacity: 0, rotate: -90 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            >
              <Sun className="w-5 h-5 text-amber-500" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Glow ring */}
      <motion.div
        className="absolute inset-0 rounded-2xl"
        animate={{
          boxShadow: isDark
            ? '0 0 15px rgba(168, 85, 247, 0.2), inset 0 0 15px rgba(168, 85, 247, 0.05)'
            : '0 0 15px rgba(251, 191, 36, 0.2), inset 0 0 15px rgba(251, 191, 36, 0.05)',
        }}
        transition={{ duration: 0.5 }}
      />
    </motion.button>
  );
}
