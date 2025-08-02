'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const pathname = usePathname();

  const navigationItems = [
    { href: '/dashboard', label: 'Dashboard', icon: '📊' },
    { href: '/dashboard/add', label: 'Add Snippet', icon: '➕' },
  ];

  return (
    <div className="min-h-screen bg-cyber-dark text-white">
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-cyber-gray border-b border-cyber-blue/20 px-6 py-4"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <motion.h1
              className="text-2xl font-bold font-cyber text-cyber-blue"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              CodeStash Admin
            </motion.h1>
            <div className="w-px h-6 bg-cyber-blue/30"></div>
            <span className="text-cyber-green text-sm font-mono">v1.0.0</span>
          </div>
          
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse"></div>
            <span className="text-xs text-cyber-green font-mono">ONLINE</span>
          </div>
        </div>
      </motion.header>

      <div className="flex">
        {/* Sidebar */}
        <motion.aside
          initial={{ x: -300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-64 bg-cyber-gray border-r border-cyber-blue/20 min-h-[calc(100vh-80px)]"
        >
          <nav className="p-6">
            <ul className="space-y-2">
              {navigationItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link href={item.href}>
                      <motion.div
                        className={`flex items-center space-x-3 px-4 py-3 rounded-lg font-mono text-sm transition-all duration-200 ${
                          isActive
                            ? 'bg-cyber-blue/20 text-cyber-blue border border-cyber-blue/30 shadow-cyber'
                            : 'text-gray-300 hover:bg-cyber-light-gray hover:text-cyber-blue'
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span className="text-lg">{item.icon}</span>
                        <span>{item.label}</span>
                        {isActive && (
                          <motion.div
                            layoutId="activeIndicator"
                            className="ml-auto w-2 h-2 bg-cyber-blue rounded-full"
                          />
                        )}
                      </motion.div>
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* System Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-8 p-4 bg-cyber-darker rounded-lg border border-cyber-blue/10"
            >
              <h3 className="text-xs font-mono text-cyber-blue mb-2">SYSTEM STATUS</h3>
              <div className="space-y-1 text-xs font-mono text-gray-400">
                <div className="flex justify-between">
                  <span>Database:</span>
                  <span className="text-cyber-green">Connected</span>
                </div>
                <div className="flex justify-between">
                  <span>Memory:</span>
                  <span className="text-cyber-yellow">78%</span>
                </div>
                <div className="flex justify-between">
                  <span>Uptime:</span>
                  <span className="text-cyber-blue">99.9%</span>
                </div>
              </div>
            </motion.div>
          </nav>
        </motion.aside>

        {/* Main Content */}
        <main className="flex-1 bg-cyber-dark">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-6"
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
