import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Square, Play, RotateCcw, Trash2, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';

const VoiceRecorder: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const startRecording = () => {
    setIsRecording(true);
    setAudioUrl(null);
    setRecordingTime(0);
  };

  const stopRecording = () => {
    setIsRecording(false);
    // Mock audio generation
    setAudioUrl('mock-audio-url');
  };

  const resetRecording = () => {
    setAudioUrl(null);
    setRecordingTime(0);
  };

  return (
    <Card glass className="p-8 border-dashed border-2 flex flex-col items-center">
      {!audioUrl && !isRecording && (
        <div className="text-center space-y-6">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary animate-pulse">
            <Mic size={32} />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold">Ready to record?</h3>
            <p className="text-sm text-muted-foreground">Click the button below to start your response.</p>
          </div>
          <Button size="lg" onClick={startRecording} className="px-10">Start Recording</Button>
        </div>
      )}

      {isRecording && (
        <div className="text-center space-y-8 w-full">
          <div className="relative h-24 flex items-center justify-center overflow-hidden">
            <div className="flex items-end space-x-1 h-12">
              {Array.from({ length: 40 }).map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    height: [
                      Math.random() * 20 + 5, 
                      Math.random() * 40 + 10, 
                      Math.random() * 20 + 5
                    ] 
                  }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 0.5 + Math.random() * 0.5,
                    ease: "easeInOut"
                  }}
                  className="w-1 bg-primary rounded-full"
                />
              ))}
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
          </div>
          
          <div className="flex flex-col items-center space-y-4">
             <span className="text-4xl font-mono font-bold text-primary">{formatTime(recordingTime)}</span>
             <p className="text-xs uppercase tracking-[0.2em] text-red-500 font-bold animate-pulse">Recording In Progress...</p>
          </div>

          <Button 
            size="lg" 
            variant="secondary" 
            onClick={stopRecording}
            className="bg-red-500/10 text-red-500 hover:bg-red-500/20 border-red-500/20 px-10"
          >
            <Square size={18} className="mr-2 fill-current" /> Stop Recording
          </Button>
        </div>
      )}

      {audioUrl && !isRecording && (
        <div className="w-full space-y-8">
          <div className="flex items-center justify-center space-x-3 text-green-500">
            <CheckCircle2 size={24} />
            <span className="font-bold">Recording captured successfully</span>
          </div>

          <div className="bg-secondary/30 p-4 rounded-xl flex items-center space-x-4 border border-white/5">
             <Button size="sm" variant="glass" className="rounded-full w-12 h-12 p-0">
               <Play size={20} className="fill-current" />
             </Button>
             <div className="flex-1 h-1 bg-white/10 rounded-full relative">
               <div className="absolute inset-y-0 left-0 w-1/3 bg-primary rounded-full" />
             </div>
             <span className="text-sm font-mono text-muted-foreground">{formatTime(recordingTime)}</span>
          </div>

          <div className="flex justify-center space-x-4">
            <Button variant="outline" onClick={resetRecording}>
              <RotateCcw size={18} className="mr-2" /> Re-record
            </Button>
            <Button variant="outline" className="text-red-500 border-red-500/10 hover:bg-red-500/5" onClick={resetRecording}>
              <Trash2 size={18} className="mr-2" /> Delete
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
};

export default VoiceRecorder;
