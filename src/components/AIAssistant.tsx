import { motion, AnimatePresence } from 'motion/react';
import { Bot, User, Send, X, Terminal as TerminalIcon } from 'lucide-react';
import { useState } from 'react';
import { Card } from './Card';

export const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-24 right-6 md:bottom-8 md:right-8 z-[60]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-20 right-0 w-[350px] md:w-[400px] h-[500px] glass-panel flex flex-col shadow-2xl overflow-hidden"
          >
            <header className="border-b border-primary-container/20 bg-surface-low/40 flex justify-between items-center p-3">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-primary-container animate-pulse" />
                <h1 className="font-headline font-bold text-primary-container tracking-widest glow-text text-sm uppercase">TRỢ LÝ PI</h1>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-zinc-500 hover:text-primary-container transition-colors">
                <X className="w-4 h-4" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              <div className="flex gap-3">
                <div className="w-8 h-8 flex-shrink-0 bg-primary-container/20 flex items-center justify-center border border-primary-container/40">
                  <Bot className="w-4 h-4 text-primary-container" />
                </div>
                <div className="flex-1">
                  <p className="font-label text-[10px] text-primary-container mb-1 uppercase">PI // ARCHITECT_AI</p>
                  <div className="bg-surface-low p-3 border-l-2 border-primary-container font-mono text-xs leading-relaxed text-primary-container/80">
                    Chào bạn! Tôi là PI. Tôi thấy bạn đang bắt đầu tìm hiểu về Phát triển Web. Rất vui được đồng hành cùng bạn.
                  </div>
                </div>
              </div>

              <div className="flex gap-3 flex-row-reverse">
                <div className="w-8 h-8 flex-shrink-0 bg-white/5 flex items-center justify-center border border-white/10">
                  <User className="w-4 h-4 text-white/60" />
                </div>
                <div className="flex-1 text-right">
                  <p className="font-label text-[10px] text-white/40 mb-1 uppercase">USER // INITIATE</p>
                  <div className="bg-surface-high/30 p-3 border-r-2 border-white/20 inline-block font-sans text-xs text-white">
                    PI ơi, DOM Manipulation là gì vậy?
                  </div>
                </div>
              </div>
            </div>

            <footer className="border-t border-primary-container/10 bg-surface-low/60 p-4">
              <div className="relative flex items-center bg-surface-low border-b-2 border-white/10 focus-within:border-primary-container transition-all">
                <span className="pl-2 text-primary-container font-mono font-bold">&gt;</span>
                <input 
                  className="w-full bg-transparent border-none focus:ring-0 text-primary-container font-mono placeholder-primary-container/30 p-2 text-xs" 
                  placeholder="Đặt câu hỏi cho PI..."
                  type="text"
                />
                <button className="p-2 text-primary-container hover:bg-primary-container/10">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center justify-center w-14 h-14 bg-surface border-2 border-primary-container shadow-[0_0_20px_rgba(0,255,65,0.3)] hover:shadow-[0_0_30px_rgba(0,255,65,0.5)] transition-all duration-300"
      >
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary-container rounded-full animate-ping" />
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary-container rounded-full" />
        <span className="font-headline font-black text-primary-container text-xl group-hover:scale-110 transition-transform">PI</span>
      </button>
    </div>
  );
};
