import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Trophy, Medal, Star, ArrowUp, ArrowDown } from 'lucide-react';

const LeaderboardPage: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="text-center md:text-left">
        <h1 className="text-3xl font-bold">Global Leaderboard</h1>
        <p className="text-muted-foreground">See how you rank against the best English learners worldwide.</p>
      </div>

      {/* Top 3 Podiums */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end pt-12 pb-8">
        {/* Rank 2 */}
        <div className="order-2 md:order-1">
          <Card glass className="p-6 text-center border-blue-500/20 relative group hover:border-blue-500/40 transition-colors">
            <div className="absolute -top-12 left-1/2 -translate-x-1/2">
               <div className="w-20 h-20 rounded-full border-4 border-blue-500 overflow-hidden shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" alt="Sarah" />
               </div>
               <div className="absolute -bottom-2 -right-2 bg-blue-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 border-background">2</div>
            </div>
            <div className="mt-8">
              <h3 className="font-bold text-lg">Sarah Connor</h3>
              <p className="text-sm text-blue-500 font-bold">98.2 Points</p>
              <div className="mt-4 flex justify-center space-x-2 text-[10px] text-muted-foreground font-bold uppercase">
                <span>USA</span><span>•</span><span>Level C2</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Rank 1 */}
        <div className="order-1 md:order-2">
          <Card glass className="p-8 text-center border-yellow-500/30 relative scale-110 shadow-2xl shadow-yellow-500/5 group hover:border-yellow-500/50 transition-colors">
            <div className="absolute -top-16 left-1/2 -translate-x-1/2">
               <div className="w-24 h-24 rounded-full border-4 border-yellow-500 overflow-hidden shadow-[0_0_30px_rgba(234,179,8,0.3)] animate-pulse-soft">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Alex" />
               </div>
               <div className="absolute -bottom-2 -right-2 bg-yellow-500 text-black w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 border-background">
                 <Trophy size={20} />
               </div>
            </div>
            <div className="mt-12">
              <h3 className="font-bold text-2xl">Alex Rivera</h3>
              <p className="text-lg text-yellow-500 font-bold">99.8 Points</p>
              <div className="mt-4 flex justify-center space-x-2 text-xs text-muted-foreground font-bold uppercase tracking-widest">
                <span>ES</span><span>•</span><span>Level C2</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Rank 3 */}
        <div className="order-3">
          <Card glass className="p-6 text-center border-orange-500/20 relative group hover:border-orange-500/40 transition-colors">
            <div className="absolute -top-12 left-1/2 -translate-x-1/2">
               <div className="w-20 h-20 rounded-full border-4 border-orange-500 overflow-hidden shadow-[0_0_20px_rgba(249,115,22,0.3)]">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Marco" alt="Marco" />
               </div>
               <div className="absolute -bottom-2 -right-2 bg-orange-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 border-background">3</div>
            </div>
            <div className="mt-8">
              <h3 className="font-bold text-lg">Marco Polo</h3>
              <p className="text-sm text-orange-500 font-bold">97.5 Points</p>
              <div className="mt-4 flex justify-center space-x-2 text-[10px] text-muted-foreground font-bold uppercase">
                <span>Italy</span><span>•</span><span>Level C1</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* List */}
      <Card glass className="p-0 overflow-hidden">
        <div className="p-6 border-b border-white/10 flex justify-between items-center font-bold uppercase tracking-widest text-xs text-muted-foreground">
          <span>Rank & Learner</span>
          <div className="flex space-x-24 mr-8">
            <span>Level</span>
            <span>Score</span>
          </div>
        </div>
        <div className="divide-y divide-white/5">
          {[
            { rank: 4, name: 'Alice Smith', level: 'B2', score: 94.2, trend: 'up' },
            { rank: 5, name: 'John Doe', level: 'C1', score: 92.8, trend: 'down' },
            { rank: 6, name: 'Felix (You)', level: 'B2', score: 88.5, trend: 'up', isCurrent: true },
            { rank: 7, name: 'Elena Gilbert', level: 'B1', score: 85.0, trend: 'up' },
            { rank: 8, name: 'Damon Salvatore', level: 'C2', score: 82.3, trend: 'down' },
          ].map((item, i) => (
            <div key={i} className={cn(
              "px-8 py-4 flex items-center justify-between hover:bg-white/5 transition-colors",
              item.isCurrent && "bg-primary/5 border-l-4 border-primary"
            )}>
              <div className="flex items-center space-x-6">
                <span className="font-mono font-bold text-muted-foreground w-4">{item.rank}</span>
                <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10 bg-secondary/50">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${item.name}`} alt={item.name} />
                </div>
                <span className={cn("font-bold", item.isCurrent && "text-primary")}>{item.name}</span>
              </div>
              <div className="flex items-center space-x-24">
                <span className="font-bold text-sm text-muted-foreground">{item.level}</span>
                <div className="flex items-center space-x-4">
                  <span className="font-bold w-12 text-right">{item.score}</span>
                  {item.trend === 'up' ? <ArrowUp size={14} className="text-green-500" /> : <ArrowDown size={14} className="text-red-500" />}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default LeaderboardPage;
