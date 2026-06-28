import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { TextField } from '../components/ui/TextField';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { Chrome, ArrowRight } from 'lucide-react';

const RegisterPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-indigo-900/20 via-background to-background">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-[500px]"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 mb-6">
            <div className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <span className="text-2xl font-bold tracking-tight">Lexis</span>
          </Link>
          <h1 className="text-3xl font-bold tracking-tight">Create your account</h1>
          <p className="text-muted-foreground mt-2">Start your journey to English mastery today</p>
        </div>

        <Card className="p-8">
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <TextField label="First Name" placeholder="John" required />
              <TextField label="Last Name" placeholder="Doe" required />
            </div>
            <TextField 
              label="Email Address" 
              placeholder="name@example.com" 
              type="email"
              required 
            />
            <TextField 
              label="Password" 
              placeholder="••••••••" 
              type="password" 
              required 
            />
            <p className="text-[10px] text-muted-foreground px-1 leading-relaxed font-bold">
              By clicking sign up, you agree to our <span className="text-primary font-bold">Terms of Service</span> and <span className="text-primary font-bold">Privacy Policy</span>.
            </p>
            <Button className="w-full h-12" size="lg">
              Sign Up <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </form>

          <div className="mt-8 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10 font-bold"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-transparent px-2 text-muted-foreground font-bold">Or sign up with</span>
            </div>
          </div>

          <div className="mt-8">
            <Button variant="outline" className="w-full h-12">
              <Chrome className="mr-2 w-4 h-4" /> Google
            </Button>
          </div>
        </Card>

        <p className="text-center mt-8 text-sm text-muted-foreground font-bold">
          Already have an account?{' '}
          <Link to="/login" className="text-primary hover:underline font-bold">
            Log in
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default RegisterPage;
