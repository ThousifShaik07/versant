import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { 
  Trophy, 
  Target, 
  Clock, 
  TrendingUp, 
  Play, 
  Calendar,
  CheckCircle2
} from 'lucide-react';

const StatCard: React.FC<{ label: string, value: string, icon: React.ReactNode, delta: string, trend: 'up' | 'down' }> = ({
  label, value, icon, delta, trend
}) => (
  <Card glass className="p-6">
    <div className="flex justify-between items-start">
      <div className="p-3 rounded-xl bg-primary/10 text-primary">
        {icon}
      </div>
      <div className={cn(
        "text-xs font-bold px-2 py-1 rounded-full",
        trend === 'up' ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
      )}>
        {delta}
      </div>
    </div>
    <div className="mt-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <h3 className="text-3xl font-bold mt-1">{value}</h3>
    </div>
  </Card>
);

const DashboardPage: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, Felix. You&apos;re making great progress!</p>
        </div>
        <Button size="lg" className="shadow-lg shadow-primary/20">
          <Play className="mr-2 w-4 h-4 fill-current" /> Start New Test
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Average Score" 
          value="84/100" 
          icon={<Trophy size={24} />} 
          delta="+4.2%" 
          trend="up" 
        />
        <StatCard 
          label="Tests Completed" 
          value="12" 
          icon={<CheckCircle2 size={24} />} 
          delta="+2" 
          trend="up" 
        />
        <StatCard 
          label="Accuracy" 
          value="92.4%" 
          icon={<Target size={24} />} 
          delta="+0.8%" 
          trend="up" 
        />
        <StatCard 
          label="Practice Time" 
          value="18.5h" 
          icon={<Clock size={24} />} 
          delta="-2.1h" 
          trend="down" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Progress Chart Placeholder */}
        <Card glass className="lg:col-span-2 p-8 h-[400px] flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold flex items-center">
              <TrendingUp className="mr-2 text-primary" size={24} /> Performance Trend
            </h3>
            <select className="bg-secondary/50 border border-white/10 rounded-lg px-3 py-1 text-sm">
              <option>Last 30 Days</option>
              <option>Last 6 Months</option>
            </select>
          </div>
          <div className="flex-1 w-full bg-secondary/20 rounded-2xl flex items-end justify-around p-8 gap-4">
            {[40, 65, 45, 80, 55, 90, 75].map((val, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${val}%` }}
                className="w-12 premium-gradient rounded-t-lg relative group"
              >
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                  {val}%
                </div>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-around mt-4 text-xs text-muted-foreground uppercase tracking-widest">
            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
          </div>
        </Card>

        {/* Recent Activity */}
        <Card glass className="p-8">
          <h3 className="text-xl font-bold mb-6 flex items-center">
            <Calendar className="mr-2 text-primary" size={24} /> Recent Activity
          </h3>
          <div className="space-y-6">
            {[
              { type: 'Test', title: 'Advanced Grammar B2', date: '2 hours ago', score: '88%' },
              { type: 'Practice', title: 'Speaking Fluidity', date: 'Yesterday', score: '-' },
              { type: 'Test', title: 'Listening Comprehension', date: '3 days ago', score: '92%' },
              { type: 'Award', title: 'Weekly Streaker', date: '4 days ago', score: 'Gold' },
            ].map((activity, i) => (
              <div key={i} className="flex items-start space-x-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-secondary/50 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold truncate group-hover:text-primary transition-colors">{activity.title}</p>
                  <p className="text-xs text-muted-foreground">{activity.date} • {activity.type}</p>
                </div>
                <span className="text-sm font-bold text-primary">{activity.score}</span>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-8">View All Activity</Button>
        </Card>
      </div>

      {/* Upcoming Tests Section */}
      <h2 className="text-2xl font-bold mt-12 mb-6">Upcoming Recommended Tests</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'IELTS Academic Mock', duration: '2h 45m', questions: 40, difficulty: 'Hard' },
          { title: 'Business Communication', duration: '45m', questions: 25, difficulty: 'Medium' },
          { title: 'Vocabulary Mastery', duration: '15m', questions: 50, difficulty: 'Easy' },
        ].map((test, i) => (
          <Card key={i} glass className="p-6 hover:translate-y-[-4px] transition-transform cursor-pointer">
            <h4 className="font-bold text-lg mb-2">{test.title}</h4>
            <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-6">
              <span className="flex items-center"><Clock size={12} className="mr-1" /> {test.duration}</span>
              <span className="flex items-center"><FileText size={12} className="mr-1" /> {test.questions} Qs</span>
            </div>
            <div className="flex justify-between items-center">
              <span className={cn(
                "px-2 py-1 rounded text-[10px] font-bold uppercase",
                test.difficulty === 'Hard' ? "bg-red-500/10 text-red-500" : 
                test.difficulty === 'Medium' ? "bg-yellow-500/10 text-yellow-500" : "bg-green-500/10 text-green-500"
              )}>
                {test.difficulty}
              </span>
              <Button size="sm">Enroll</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DashboardPage;
