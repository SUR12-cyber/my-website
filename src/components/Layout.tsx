import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import FloatingChatbot from './FloatingChatbot';
import { useSidebar } from '../context/SidebarContext';

export default function Layout() {
  const { isCollapsed } = useSidebar();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <div className="min-h-screen">
      <Sidebar />
      <Navbar />

      <motion.main
        className={clsx(
          'pt-24 pb-24 lg:pb-8 px-4 lg:px-8',
          'transition-all duration-300 min-h-screen'
        )}
        animate={{
          marginLeft: isDesktop ? (isCollapsed ? 80 : 260) : 0,
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        <Outlet />
      </motion.main>

      <FloatingChatbot />
    </div>
  );
}
