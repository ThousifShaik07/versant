import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { Home, Search, Ghost } from 'lucide-react';

const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-background relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" 
      />
      
      <div className="text-center relative z-10 max-w-lg">
        <motion.div
           initial={{ y: 20, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           className="relative inline-block mb-12"
        >
          <h1 className="text-[180px] font-black tracking-tighter text-secondary/30 select-none">404</h1>
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-40 h-40 premium-gradient rounded-full blur-2xl opacity-20 animate-pulse" />
             <Ghost size={80} className="text-primary animate-bounce-slow" />
          </div>
        </motion.div>

        <h2 className="text-4xl font-bold tracking-tight mb-4">Lost in Translation?</h2>
        <p className="text-muted-foreground text-lg mb-10 leading-relaxed font-bold">
          The page you are looking for doesn&apos;t exist or has been moved to another coordinate.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
           <Link to="/" className="w-full sm:w-auto">
             <Button size="lg" className="w-full">
               <Home className="mr-2 w-4 h-4" /> Back Home
             </Button>
           </Link>
           <Button variant="outline" size="lg" className="w-full sm:w-auto">
             <Search className="mr-2 w-4 h-4" /> Search Site
           </Button>
        </div>
      </div>
      
      {/* Custom slow bounce animation */}
      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default NotFoundPage;
