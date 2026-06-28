import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  Flag, 
  LayoutGrid, 
  X,
  Volume2,
  Mic
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

const AssessmentLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [timeLeft, setTimeLeft] = useState(3600); // 1 hour in seconds
  const [showPalette, setShowPalette] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h > 0 ? h + ':' : ''}${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-background flex flex-col overflow-hidden">
      {/* Test Header */}
      <header className="h-20 glass border-b border-white/10 px-8 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 premium-gradient rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">L</span>
            </div>
            <span className="font-bold hidden md:block">Lexis Assessment</span>
          </div>
          <div className="h-6 w-px bg-white/10 hidden md:block" />
          <div>
            <h2 className="font-bold text-sm md:text-base truncate max-w-[200px]">General English Proficiency B2</h2>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Module 3: Speaking & Listening</p>
          </div>
        </div>

        <div className="flex items-center space-x-4 md:space-x-8">
          <div className="flex items-center space-x-2 bg-secondary/50 px-4 py-2 rounded-xl border border-white/10 min-w-[100px] justify-center">
            <Clock size={18} className={cn("text-primary", timeLeft < 300 && "text-red-500 animate-pulse")} />
            <span className={cn("font-mono font-bold", timeLeft < 300 && "text-red-500")}>
              {formatTime(timeLeft)}
            </span>
          </div>
          <Button variant="ghost" size="sm" className="hidden lg:flex items-center text-red-500 hover:bg-red-500/10 font-bold">
            <X size={18} className="mr-2" /> Exit Test
          </Button>
        </div>
      </header>

      {/* Main Test Area */}
      <div className="flex-1 flex overflow-hidden relative">
        <section className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
          <div className="max-w-4xl mx-auto pb-32">
            {children}
          </div>
        </section>

        {/* Right Sidebar - Question Palette (Desktop) */}
        <aside className={cn(
          "w-80 glass border-l border-white/10 p-6 hidden xl:block transition-all",
          !showPalette && "translate-x-full absolute right-0"
        )}>
          <h3 className="font-bold mb-6 flex items-center">
            <LayoutGrid size={18} className="mr-2" /> Question Palette
          </h3>
          <div className="grid grid-cols-5 gap-3">
            {Array.from({ length: 45 }).map((_, i) => (
              <button 
                key={i}
                className={cn(
                  "h-10 w-10 rounded-lg flex items-center justify-center text-xs font-bold transition-all",
                  i === 0 ? "bg-primary text-white ring-2 ring-primary ring-offset-2 ring-offset-background" : 
                  i < 5 ? "bg-green-500/20 text-green-500 border border-green-500/20" :
                  i === 12 ? "bg-yellow-500/20 text-yellow-500 border border-yellow-500/20" :
                  "bg-secondary/50 text-muted-foreground border border-white/10 hover:border-white/30"
                )}
              >
                {i + 1}
              </button>
            ))}
          </div>
          
          <div className="mt-12 space-y-4">
            <div className="flex items-center text-xs text-muted-foreground font-bold">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2" /> Answered
            </div>
            <div className="flex items-center text-xs text-muted-foreground font-bold">
              <div className="w-3 h-3 bg-primary rounded-full mr-2 shadow-[0_0_8px_rgba(124,58,237,0.5)]" /> Current
            </div>
            <div className="flex items-center text-xs text-muted-foreground font-bold">
              <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2" /> Marked for Review
            </div>
            <div className="flex items-center text-xs text-muted-foreground font-bold">
              <div className="w-3 h-3 bg-secondary rounded-full mr-2 border border-white/10" /> Not Visited
            </div>
          </div>
        </aside>
      </div>

      {/* Test Footer Navigation */}
      <footer className="h-24 glass border-t border-white/10 px-8 flex items-center justify-between z-50">
        <div className="flex items-center space-x-4">
          <Button variant="outline" className="hidden md:flex font-bold">
            <Flag size={18} className="mr-2" /> Mark for Review
          </Button>
          <Button variant="ghost" className="md:hidden">
            <Flag size={18} />
          </Button>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 mr-8 hidden lg:flex">
             <span className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Progress</span>
             <div className="w-48 h-2 bg-secondary rounded-full overflow-hidden border border-white/10">
               <motion.div 
                 className="h-full premium-gradient" 
                 initial={{ width: 0 }}
                 animate={{ width: '45%' }}
               />
             </div>
             <span className="text-xs font-bold">45%</span>
          </div>

          <div className="flex items-center space-x-3 font-bold">
            <Button variant="secondary">
              <ChevronLeft size={18} className="mr-2" /> Previous
            </Button>
            <Button className="px-10">
              Next <ChevronRight size={18} className="ml-2" />
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AssessmentLayout;
