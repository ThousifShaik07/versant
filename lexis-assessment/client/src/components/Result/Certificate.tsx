import React from 'react';
import { Card } from './ui/Card';
import { Award, ShieldCheck } from 'lucide-react';

interface CertificateProps {
  userName: string;
  testName: string;
  score: number;
  date: string;
  certificateId: string;
}

const Certificate: React.FC<CertificateProps> = ({ userName, testName, score, date, certificateId }) => {
  return (
    <Card className="w-[800px] h-[600px] p-0 overflow-hidden bg-white text-slate-900 border-[12px] border-slate-100 relative shadow-2xl">
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-32 h-32 border-l-8 border-top-8 border-primary/20" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-r-8 border-bottom-8 border-primary/20" />
      
      <div className="h-full flex flex-col items-center justify-between py-16 px-20 text-center">
        <div className="space-y-4">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl rotate-3">
              <Award size={40} />
            </div>
          </div>
          <h1 className="text-4xl font-serif font-bold uppercase tracking-widest text-slate-800">Certificate of Achievement</h1>
          <p className="text-slate-500 font-medium">This is to certify that</p>
        </div>

        <div className="space-y-2">
          <h2 className="text-5xl font-serif font-bold text-primary italic">{userName}</h2>
          <div className="h-0.5 w-full bg-slate-200" />
        </div>

        <div className="space-y-4">
          <p className="text-lg leading-relaxed text-slate-600">
            Has successfully demonstrated proficiency in English language skills and achieved a score of **{score}%** 
            in the **{testName}** assessment.
          </p>
        </div>

        <div className="w-full flex justify-between items-end pt-12">
          <div className="text-left space-y-1">
            <p className="text-[10px] uppercase font-bold text-slate-400">Date of Issue</p>
            <p className="font-bold text-sm">{date}</p>
          </div>
          
          <div className="flex flex-col items-center">
             <ShieldCheck size={32} className="text-slate-200 mb-2" />
             <p className="text-[8px] uppercase font-bold text-slate-300">Verified by Lexis AI</p>
          </div>

          <div className="text-right space-y-1">
            <p className="text-[10px] uppercase font-bold text-slate-400">Certificate ID</p>
            <p className="font-mono text-xs font-bold">{certificateId}</p>
          </div>
        </div>
      </div>

      {/* Gold Seal Overlay */}
      <div className="absolute top-8 right-8 w-24 h-24 opacity-10 pointer-events-none">
         <Award size={96} className="text-primary rotate-12" />
      </div>
    </Card>
  );
};

export default Certificate;
