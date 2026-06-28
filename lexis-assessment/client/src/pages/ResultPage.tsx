import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { 
  Award, 
  Download, 
  Share2, 
  TrendingUp, 
  ArrowLeft,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ScoreRing: React.FC<{ score: number, label: string, color: string }> = ({ score, label, color }) => (
  <div className="flex flex-col items-center space-y-4">
    <div className="relative w-32 h-32">
      <svg className="w-full h-full" viewBox="0 0 100 100">
        <circle 
          className="text-white/5 stroke-current" 
          strokeWidth="8" 
          cx="50" cy="50" r="40" fill="transparent" 
        />
        <motion.circle 
          className={cn("stroke-current", color)}
          strokeWidth="8" 
          strokeLinecap="round" 
          cx="50" cy="50" r="40" fill="transparent" 
          initial={{ strokeDasharray: "0 251" }}
          animate={{ strokeDasharray: `${(score / 100) * 251.2} 251.2` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-3xl font-bold">{score}%</span>
      </div>
    </div>
    <span className="text-sm font-medium text-muted-foreground">{label}</span>
  </div>
);

const ResultPage: React.FC = () => {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center space-x-4">
        <Link to="/dashboard">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="mr-2 w-4 h-4" /> Back to Dashboard
          </Button>
        </Link>
      </div>

      {/* Header Banner */}
      <Card glass className="p-10 premium-gradient border-none relative overflow-hidden">
        <div className="relative z-10 text-white space-y-4">
           <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-xl mb-6">
             <Award size={40} />
           </div>
           <h1 className="text-4xl font-bold">Congratulations, Felix!</h1>
           <p className="text-white/80 max-w-xl text-lg">
             You have successfully completed the **General English Proficiency B2** test. 
             Based on your performance, your level is currently estimated at **Upper Intermediate (B2)**.
           </p>
           <div className="pt-4 flex space-x-4">
             <Button variant="secondary" className="bg-white text-primary hover:bg-white/90">
               <Download className="mr-2 w-4 h-4" /> Download Certificate
             </Button>
             <Button variant="glass" className="border-white/40 text-white hover:bg-white/10">
               <Share2 className="mr-2 w-4 h-4" /> Share Result
             </Button>
           </div>
        </div>
        {/* Abstract background shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-900/20 rounded-full translate-y-1/2 -translate-x-1/4 blur-2xl" />
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Detailed Scores */}
        <Card glass className="lg:col-span-2 p-8">
          <h2 className="text-xl font-bold mb-8">Skill Analysis</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <ScoreRing score={88} label="Listening" color="text-blue-500" />
            <ScoreRing score={74} label="Reading" color="text-purple-500" />
            <ScoreRing score={92} label="Speaking" color="text-indigo-500" />
            <ScoreRing score={82} label="Writing" color="text-pink-500" />
          </div>

          <div className="space-y-6">
            <h3 className="font-bold flex items-center text-primary">
              <TrendingUp className="mr-2" size={20} /> Recommendations
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-green-500/5 border border-green-500/10 flex items-start space-x-3">
                <CheckCircle2 className="text-green-500 mt-1 shrink-0" size={18} />
                <p className="text-sm">Your **speaking fluency** is exceptional. You maintain consistent pace and natural intonation.</p>
              </div>
              <div className="p-4 rounded-xl bg-yellow-500/5 border border-yellow-500/10 flex items-start space-x-3">
                <AlertCircle className="text-yellow-500 mt-1 shrink-0" size={18} />
                <p className="text-sm">Focus on **complex sentence structures** in writing to improve your academic tone.</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Global Stats */}
        <Card glass className="p-8">
          <h2 className="text-xl font-bold mb-6">World Ranking</h2>
          <div className="space-y-8">
            <div className="text-center">
               <span className="text-5xl font-extrabold text-gradient">Top 5%</span>
               <p className="text-sm text-muted-foreground mt-2 font-bold uppercase tracking-widest">Global Percentile</p>
            </div>
            <div className="space-y-4">
              {[
                { name: 'Vocabulary', rank: '94th', percentile: 94 },
                { name: 'Grammar', rank: '82nd', percentile: 82 },
                { name: 'Fluency', rank: '97th', percentile: 97 },
              ].map((stat, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{stat.name}</span>
                    <span className="font-bold text-primary">{stat.rank}</span>
                  </div>
                  <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full premium-gradient"
                      initial={{ width: 0 }}
                      animate={{ width: `${stat.percentile}%` }}
                      transition={{ delay: 1, duration: 1 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ResultPage;
