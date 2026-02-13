import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';
import clsx from 'clsx';

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 lg:bottom-8 lg:right-8">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className={clsx(
              'absolute bottom-20 right-0 w-80 sm:w-96 rounded-3xl overflow-hidden',
              'backdrop-blur-xl border',
              'bg-white/90 dark:bg-gray-900/90',
              'border-white/20 dark:border-white/10',
              'shadow-2xl'
            )}
          >
            {/* Header */}
            <div className="px-5 py-4 bg-gradient-neon flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">AI Assistant</p>
                  <p className="text-[10px] text-white/70">Powered by SocietyHub AI</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            {/* Messages */}
            <div className="h-80 p-4 space-y-3 overflow-y-auto">
              <div className="flex gap-2">
                <div className="w-7 h-7 rounded-lg bg-gradient-neon flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Sparkles className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="px-4 py-2.5 rounded-2xl rounded-tl-sm bg-gray-100 dark:bg-gray-800 max-w-[80%]">
                  <p className="text-sm text-gray-700 dark:text-gray-200">
                    Hey! 👋 I&apos;m your AI assistant. I can help you find societies, recommend events, or answer questions about campus activities.
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <div className="w-7 h-7 rounded-lg bg-gradient-neon flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Sparkles className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="px-4 py-2.5 rounded-2xl rounded-tl-sm bg-gray-100 dark:bg-gray-800 max-w-[80%]">
                  <p className="text-sm text-gray-700 dark:text-gray-200">
                    Try asking me something like:
                  </p>
                  <ul className="text-xs text-gray-500 dark:text-gray-400 mt-2 space-y-1">
                    <li>• &quot;What society should I join?&quot;</li>
                    <li>• &quot;Show upcoming tech events&quot;</li>
                    <li>• &quot;How to start a new society?&quot;</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-200/50 dark:border-gray-700/50">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Type a message..."
                  className={clsx(
                    'flex-1 px-4 py-2.5 rounded-2xl text-sm',
                    'bg-gray-100 dark:bg-gray-800',
                    'text-gray-900 dark:text-white',
                    'placeholder:text-gray-400 dark:placeholder:text-gray-500',
                    'outline-none focus:ring-2 focus:ring-neon-cyan/50',
                    'transition-all duration-200'
                  )}
                />
                <motion.button
                  className="w-10 h-10 rounded-2xl bg-gradient-neon flex items-center justify-center text-white"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Send className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-14 h-14 rounded-2xl bg-gradient-neon flex items-center justify-center text-white shadow-neon-glow"
        animate={{
          y: isOpen ? 0 : [0, -6, 0],
        }}
        transition={{
          y: {
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Outer ring pulse */}
        {!isOpen && (
          <div className="absolute inset-0 rounded-2xl animate-ring-pulse border-2 border-neon-cyan" />
        )}
      </motion.button>
    </div>
  );
}
