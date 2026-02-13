import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, ChevronDown, User, Settings, LogOut } from 'lucide-react';
import clsx from 'clsx';
import ThemeToggle from './ThemeToggle';
import { useSidebar } from '../context/SidebarContext';

export default function Navbar() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const { isCollapsed } = useSidebar();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <header
      className={clsx(
        'fixed top-0 right-0 z-30 h-18',
        'backdrop-blur-xl border-b',
        'bg-white/10 dark:bg-black/20',
        'border-white/20 dark:border-white/10',
        'transition-all duration-300 flex items-center px-4 lg:px-6 gap-4'
      )}
      style={{
        left: isDesktop ? (isCollapsed ? 80 : 260) : 0,
      }}
    >
      {/* Search Bar */}
      <div className="flex-1 max-w-xl">
        <div
          className={clsx(
            'flex items-center gap-2 px-4 py-2.5 rounded-2xl',
            'backdrop-blur-xl border transition-all duration-300',
            searchFocused
              ? 'bg-white/20 dark:bg-white/10 border-neon-cyan/50 shadow-neon-cyan'
              : 'bg-white/5 dark:bg-white/5 border-white/10 hover:border-white/20'
          )}
        >
          <Search
            className={clsx(
              'w-4 h-4 transition-colors duration-300',
              searchFocused ? 'text-neon-cyan' : 'text-gray-400'
            )}
          />
          <input
            type="text"
            placeholder="Search societies, events..."
            className="flex-1 bg-transparent text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-medium text-gray-400 border border-white/10 bg-white/5">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3">
        <ThemeToggle />

        {/* Notifications */}
        <motion.button
          className="relative w-12 h-12 rounded-2xl glass flex items-center justify-center hover:shadow-neon-glow transition-shadow duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Bell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          <span className="absolute top-2.5 right-2.5 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-neon-cyan" />
          </span>
        </motion.button>

        {/* Profile Dropdown */}
        <div className="relative">
          <motion.button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className={clsx(
              'flex items-center gap-2 px-3 py-2 rounded-2xl',
              'glass hover:shadow-neon-glow transition-all duration-300'
            )}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-neon flex items-center justify-center">
              <span className="text-white text-sm font-bold">A</span>
            </div>
            <span className="hidden md:block text-sm font-medium text-gray-700 dark:text-gray-200">
              Admin
            </span>
            <motion.div
              animate={{ rotate: isProfileOpen ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </motion.div>
          </motion.button>

          <AnimatePresence>
            {isProfileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className={clsx(
                  'absolute right-0 top-full mt-2 w-56 p-2 rounded-2xl',
                  'backdrop-blur-xl border',
                  'bg-white/90 dark:bg-gray-900/90',
                  'border-white/20 dark:border-white/10',
                  'shadow-xl'
                )}
              >
                <div className="px-3 py-2 mb-1 border-b border-gray-200/20 dark:border-gray-700/20">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">Admin User</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">admin@societyhub.com</p>
                </div>
                {[
                  { icon: User, label: 'Profile' },
                  { icon: Settings, label: 'Settings' },
                ].map((item) => (
                  <button
                    key={item.label}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-700 dark:text-gray-200 hover:bg-white/20 dark:hover:bg-white/5 transition-colors duration-200"
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </button>
                ))}
                <div className="mt-1 pt-1 border-t border-gray-200/20 dark:border-gray-700/20">
                  <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-500/10 transition-colors duration-200">
                    <LogOut className="w-4 h-4" />
                    Log out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
