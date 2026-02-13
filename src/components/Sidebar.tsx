import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import clsx from 'clsx';
import { useSidebar } from '../context/SidebarContext';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/societies', icon: Users, label: 'Societies' },
  { path: '/events', icon: CalendarDays, label: 'Events' },
  { path: '/ai', icon: Sparkles, label: 'AI Hub' },
];

export default function Sidebar() {
  const { isCollapsed, toggleSidebar } = useSidebar();
  const location = useLocation();

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        className={clsx(
          'hidden lg:flex flex-col fixed left-0 top-0 h-screen z-40',
          'backdrop-blur-xl border-r',
          'bg-white/10 dark:bg-black/20',
          'border-white/20 dark:border-white/10',
          'transition-colors duration-500'
        )}
        animate={{ width: isCollapsed ? 80 : 260 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 h-18 border-b border-white/10">
          <div className="w-10 h-10 rounded-2xl bg-gradient-neon flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-lg">S</span>
          </div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
                className="text-lg font-bold text-gradient whitespace-nowrap overflow-hidden"
              >
                SocietyHub
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 py-6 px-3 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <NavLink key={item.path} to={item.path}>
                <motion.div
                  className={clsx(
                    'flex items-center gap-3 px-3 py-3 rounded-2xl',
                    'transition-all duration-300 relative group',
                    isActive
                      ? 'bg-gradient-neon text-white shadow-neon-glow'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-white/10 dark:hover:bg-white/5'
                  )}
                  whileHover={{ x: isCollapsed ? 0 : 4 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <item.icon className={clsx('w-5 h-5 flex-shrink-0', isActive && 'text-white')} />
                  <AnimatePresence>
                    {!isCollapsed && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: 'auto' }}
                        exit={{ opacity: 0, width: 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-sm font-medium whitespace-nowrap overflow-hidden"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>

                  {/* Tooltip for collapsed state */}
                  {isCollapsed && (
                    <div
                      className={clsx(
                        'absolute left-full ml-3 px-3 py-1.5 rounded-xl text-xs font-medium',
                        'bg-gray-900 dark:bg-white text-white dark:text-gray-900',
                        'opacity-0 group-hover:opacity-100 pointer-events-none',
                        'transition-opacity duration-200 whitespace-nowrap z-50'
                      )}
                    >
                      {item.label}
                    </div>
                  )}
                </motion.div>
              </NavLink>
            );
          })}
        </nav>

        {/* Collapse Button */}
        <div className="p-3 border-t border-white/10">
          <motion.button
            onClick={toggleSidebar}
            className={clsx(
              'w-full flex items-center justify-center gap-2 px-3 py-3 rounded-2xl',
              'text-gray-500 dark:text-gray-400',
              'hover:bg-white/10 dark:hover:bg-white/5',
              'transition-all duration-300'
            )}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            {isCollapsed ? (
              <ChevronRight className="w-5 h-5" />
            ) : (
              <>
                <ChevronLeft className="w-5 h-5" />
                <span className="text-sm font-medium">Collapse</span>
              </>
            )}
          </motion.button>
        </div>
      </motion.aside>

      {/* Mobile Bottom Nav */}
      <nav
        className={clsx(
          'lg:hidden fixed bottom-0 left-0 right-0 z-50',
          'backdrop-blur-xl border-t',
          'bg-white/80 dark:bg-black/80',
          'border-white/20 dark:border-white/10',
          'px-2 py-2 flex items-center justify-around'
        )}
      >
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <NavLink key={item.path} to={item.path}>
              <motion.div
                className={clsx(
                  'flex flex-col items-center gap-1 px-4 py-2 rounded-2xl',
                  'transition-all duration-300',
                  isActive
                    ? 'text-neon-cyan'
                    : 'text-gray-500 dark:text-gray-400'
                )}
                whileTap={{ scale: 0.9 }}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-[10px] font-medium">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="bottomNavIndicator"
                    className="absolute -bottom-0.5 w-8 h-1 rounded-full bg-gradient-neon"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.div>
            </NavLink>
          );
        })}
      </nav>
    </>
  );
}
