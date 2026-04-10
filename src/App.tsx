import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import { Community } from './pages/Community';
import { Cpu, Terminal, FolderOpen, Bug, Network, Settings, LogOut, Users } from 'lucide-react';
import { cn } from './lib/utils';

const Sidebar = () => {
  const location = useLocation();
  const navItems = [
    { name: 'MÁY CHỦ', icon: Terminal, path: '/dashboard' },
    { name: 'CỘNG ĐỒNG', icon: Users, path: '/community' },
    { name: 'TỆP TIN', icon: FolderOpen, path: '#' },
    { name: 'GỠ LỖI', icon: Bug, path: '#' },
    { name: 'MẠNG', icon: Network, path: '#' },
    { name: 'CÀI ĐẶT', icon: Settings, path: '#' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full hidden lg:flex flex-col z-40 bg-surface-low w-64 border-r border-primary-container/5">
      <div className="p-8 pt-24">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-surface-high border border-primary-container/20 flex items-center justify-center">
            <Cpu className="w-6 h-6 text-primary-container" />
          </div>
          <div>
            <div className="font-label font-black text-primary-container text-sm">NODE_01</div>
            <div className="font-label text-[10px] text-primary-container/40 uppercase">TRẠNG THÁI: MÃ HÓA</div>
          </div>
        </div>
        <nav className="space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "flex items-center gap-4 px-4 py-3 font-label text-xs transition-all",
                location.pathname === item.path 
                  ? "bg-primary-container text-on-primary font-bold" 
                  : "text-primary-container/40 hover:bg-surface-high/20 hover:border-l-4 hover:border-primary-container"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mt-auto p-8 space-y-4">
        <button className="w-full py-4 border border-primary-container/30 text-primary-container font-label text-xs hover:bg-primary-container hover:text-on-primary transition-all">
          THỬ THÁCH MỚI
        </button>
        <Link to="/" className="flex items-center gap-4 px-4 py-3 text-primary-container/40 hover:bg-surface-high/20 font-label text-xs transition-all">
          <LogOut className="w-4 h-4" />
          ĐĂNG XUẤT
        </Link>
      </div>
    </aside>
  );
};

const TopNav = () => {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-6 py-4 bg-background/40 backdrop-blur-xl border-b border-primary-container/5">
      <Link to="/" className="text-2xl font-black tracking-tighter text-primary-container drop-shadow-[0_0_8px_rgba(0,255,65,0.5)] font-headline">
        DEVZERO
      </Link>
      <div className="hidden md:flex gap-8 items-center">
        <Link to="/curriculum" className="font-headline uppercase tracking-widest text-sm text-primary-container/60 font-medium hover:text-primary-container transition-all">LỘ TRÌNH</Link>
        <Link to="/dashboard" className={cn("font-headline uppercase tracking-widest text-sm font-medium hover:text-primary-container transition-all", location.pathname === '/dashboard' ? "text-primary-container border-l-4 border-primary-container pl-2 font-bold" : "text-primary-container/60")}>GIÁO TRÌNH</Link>
        <Link to="/community" className="font-headline uppercase tracking-widest text-sm text-primary-container/60 font-medium hover:text-primary-container transition-all">THỬ THÁCH</Link>
        <Link to="/system" className="font-headline uppercase tracking-widest text-sm text-primary-container/60 font-medium hover:text-primary-container transition-all">HỆ THỐNG</Link>
      </div>
      <button className="bg-primary-container text-on-primary px-6 py-2 font-label font-bold text-xs tracking-widest uppercase hover:translate-y-[-2px] hover:shadow-[0_0_15px_rgba(0,255,65,0.5)] transition-all">
        BẮT_ĐẦU
      </button>
    </nav>
  );
};

import { AIAssistant } from './components/AIAssistant';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background">
        <TopNav />
        <Sidebar />
        <main className="lg:ml-64">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/community" element={<Community />} />
          </Routes>
        </main>
        
        <AIAssistant />
        
        {/* Global Scanline Overlay */}
        <div className="fixed inset-0 pointer-events-none z-[100] scanline opacity-[0.03]" />
      </div>
    </Router>
  );
}
