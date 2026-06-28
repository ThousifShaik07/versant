import React from 'react';
import AssessmentLayout from '../layouts/AssessmentLayout';
import { Card } from '../components/ui/Card';
import VoiceRecorder from '../components/assessment/VoiceRecorder';
import { Volume2, Play } from 'lucide-react';
import { Button } from '../components/ui/Button';

const TestPage: React.FC = () => {
  return (
    <AssessmentLayout>
      <div className="space-y-12">
        {/* Question Instruction */}
        <section className="space-y-4">
          <span className="text-primary font-bold text-sm tracking-widest uppercase">Question 12 of 45</span>
          <h1 className="text-3xl font-bold leading-tight">
            Speaking: Read Aloud
          </h1>
          <p className="text-muted-foreground leading-relaxed text-lg">
            Look at the text below. In 40 seconds, you must read this text aloud as naturally and clearly as possible. 
            You have 40 seconds to read the text aloud.
          </p>
        </section>

        {/* Audio Prompt (Optional for other types) */}
        <Card glass className="p-4 flex items-center space-x-4 bg-primary/5 border-primary/20">
           <Button size="sm" variant="primary" className="rounded-full w-12 h-12 p-0">
             <Volume2 size={24} />
           </Button>
           <div>
             <p className="font-bold">Audio Prompt</p>
             <p className="text-xs text-muted-foreground">Click to listen to the instruction again if needed.</p>
           </div>
        </Card>

        {/* Question Text */}
        <Card className="p-10 border-2 border-white/5 bg-secondary/20">
          <p className="text-2xl md:text-3xl font-medium leading-[1.6] text-foreground/90 italic text-center">
            &quot;The rapid development of artificial intelligence has fundamentally altered the landscape of modern education. 
            While traditional methods remain valuable, the integration of intelligent systems allows for a more personalized 
            learning experience that adapts to the unique needs of every individual student.&quot;
          </p>
        </Card>

        {/* Voice Recorder Component */}
        <VoiceRecorder />

        {/* Navigation Hint */}
        <div className="text-center py-10">
          <p className="text-sm text-muted-foreground italic">
            Your response will be automatically saved. You can move to the next question when the recording is complete.
          </p>
        </div>
      </div>
    </AssessmentLayout>
  );
};

export default TestPage;
