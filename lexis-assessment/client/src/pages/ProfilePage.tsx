import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { TextField } from '../components/ui/TextField';
import { Camera, Mail, User, Shield, Key } from 'lucide-react';

const ProfilePage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold">Account Profile</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Avatar & Basic Info */}
        <div className="space-y-6">
          <Card glass className="p-8 text-center">
            <div className="relative inline-block group mb-6">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary ring-4 ring-primary/20">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" />
              </div>
              <button className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-full border-4 border-background hover:scale-110 transition-transform">
                <Camera size={16} />
              </button>
            </div>
            <h3 className="text-xl font-bold">Felix Anderson</h3>
            <p className="text-sm text-muted-foreground">Joined June 2026</p>
            <div className="mt-6 flex justify-center space-x-2">
               <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">Premium Member</span>
            </div>
          </Card>

          <Card glass className="p-6">
             <h4 className="font-bold flex items-center mb-4">
               <Shield size={18} className="mr-2 text-primary" /> Profile Status
             </h4>
             <div className="space-y-3">
               <div className="flex justify-between text-sm">
                 <span className="text-muted-foreground">Email Verified</span>
                 <span className="text-green-500 font-bold">Yes</span>
               </div>
               <div className="flex justify-between text-sm">
                 <span className="text-muted-foreground">ID Verification</span>
                 <span className="text-yellow-500 font-bold">Pending</span>
               </div>
               <div className="flex justify-between text-sm">
                 <span className="text-muted-foreground">Tests Remaining</span>
                 <span className="font-bold">4</span>
               </div>
             </div>
          </Card>
        </div>

        {/* Right Column: Settings Form */}
        <div className="lg:col-span-2">
          <Card glass className="p-8">
            <form className="space-y-8">
              <div className="space-y-6">
                <h3 className="text-xl font-bold flex items-center">
                  <User size={20} className="mr-2 text-primary" /> Personal Information
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <TextField label="First Name" defaultValue="Felix" />
                  <TextField label="Last Name" defaultValue="Anderson" />
                </div>
                <TextField label="Email Address" defaultValue="felix@example.com" icon={<Mail size={16} />} />
              </div>

              <div className="pt-8 border-t border-white/10 space-y-6">
                <h3 className="text-xl font-bold flex items-center">
                  <Key size={20} className="mr-2 text-primary" /> Security
                </h3>
                <div className="space-y-4">
                  <TextField label="Current Password" type="password" placeholder="••••••••" />
                  <TextField label="New Password" type="password" placeholder="••••••••" />
                </div>
              </div>

              <div className="pt-8 border-t border-white/10 flex justify-end space-x-4">
                <Button variant="ghost">Cancel Changes</Button>
                <Button className="px-8 font-bold">Save Changes</Button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
