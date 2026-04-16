import React from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Settings, Image as ImageIcon, Sparkles } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useLocation, Link } from 'react-router-dom';
import { TitleBar } from '../components/TitleBar';

const sidebarItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: ImageIcon, label: 'Gallery', path: '/gallery' },
  { icon: Sparkles, label: 'Enhance', path: '/enhance' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden selection:bg-primary/30 text-foreground font-sans relative">
      {/* Background blobs for premium feel */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent/20 blur-[120px] pointer-events-none" />

      {/* OS Native TitleBar Replacement */}
      <TitleBar />

      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar */}
        <aside className="w-64 glass z-10 flex h-full flex-col border-r border-border backdrop-blur-2xl">
          <div className="p-6 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
              Nexus
            </h1>
          </div>

          <nav className="flex-1 px-4 space-y-2 mt-4">
            {sidebarItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link key={item.path} to={item.path} className="block outline-none">
                  <motion.div
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200",
                      isActive 
                        ? "bg-primary/10 text-primary border border-primary/20 shadow-inner" 
                        : "text-muted hover:text-foreground hover:bg-white/5 border border-transparent"
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium text-sm">{item.label}</span>
                  </motion.div>
                </Link>
              );
            })}
          </nav>

          <div className="p-4 mt-auto">
            <div className="p-4 rounded-xl glass border border-white/5 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <p className="text-sm font-medium text-foreground relative z-10">Pro Plan</p>
              <p className="text-xs text-muted mt-1 relative z-10">Unlock all features</p>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 relative z-1 overflow-y-auto custom-scrollbar">
          <div className="p-8 max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
