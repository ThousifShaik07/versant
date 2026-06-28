import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { 
  Info, 
  Settings, 
  Mic, 
  Monitor, 
  Timer, 
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';

const InstructionsPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 py-12">
      <div>
        <h1 className="text-3xl font-bold">Preparation & Instructions</h1>
        <p className="text-muted-foreground">Please read carefully before starting the assessment.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Time Limit', value: '60 Minutes', icon: <Timer /> },
          { label: 'Total Questions', value: '45 Items', icon: <Info /> },
          { label: 'Integrity', value: 'AI Proctored', icon: <ShieldCheck /> },
        ].map((item, i) => (
          <Card key={i} glass className="p-4 flex items-center space-x-4">
            <div className="p-3 bg-primary/10 text-primary rounded-xl">{item.icon}</div>
            <div>
              <p className="text-[10px] uppercase font-bold text-muted-foreground">{item.label}</p>
              <p className="font-bold">{item.value}</p>
            </div>
          </Card>
        ))}
      </div>

      <Card glass className="p-8 space-y-8">
        <div>
          <h2 className="text-xl font-bold mb-6 flex items-center">
            <Settings className="mr-2 text-primary" size={24} /> System Requirements
          </h2>
          <div className="space-y-4">
            <div className="flex items-start space-x-3 text-sm">
              <Mic className="text-primary mt-1 shrink-0" size={18} />
              <p>A functioning microphone is required. Ensure you are in a quiet environment without background noise.</p>
            </div>
            <div className="flex items-start space-x-3 text-sm">
              <Monitor className="text-primary mt-1 shrink-0" size={18} />
              <p>Use a modern browser (Chrome, Edge, or Safari) and ensure your camera is enabled for proctoring.</p>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10">
          <h2 className="text-xl font-bold mb-6">Testing Rules</h2>
          <ul className="space-y-4">
            {[
              "Do not refresh the page during the assessment.",
              "Ensure you are alone and the area is well-lit.",
              "Speaking modules must be completed in one take.",
              "The timer cannot be paused once started.",
              "Automated submission will occur when time expires."
            ].map((rule, i) => (
              <li key={i} className="flex items-center space-x-3 text-sm group">
                <CheckCircle2 size={18} className="text-green-500 shrink-0" />
                <span className="text-foreground/80 group-hover:text-foreground transition-colors">{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      </Card>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-4">
        <div className="flex items-center space-x-2">
           <input type="checkbox" id="agree" className="rounded border-white/10" />
           <label htmlFor="agree" className="text-sm font-bold cursor-pointer">I have read and understand the instructions.</label>
        </div>
        <div className="flex space-x-4 w-full sm:w-auto">
          <Link to="/dashboard" className="flex-1 sm:flex-none">
            <Button variant="outline" className="w-full">Cancel</Button>
          </Link>
          <Link to="/test" className="flex-1 sm:flex-none">
            <Button className="w-full px-10">Start Assessment</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default InstructionsPage;
