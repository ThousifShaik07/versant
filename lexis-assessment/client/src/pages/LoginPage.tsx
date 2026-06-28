import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { TextField } from '../components/ui/TextField';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { Chrome } from 'lucide-react';

const LoginPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-background to-background">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-[450px]"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 mb-6">
            <div className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <span className="text-2xl font-bold tracking-tight">Lexis</span>
          </Link>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
          <p className="text-muted-foreground mt-2">Log in to your account to continue</p>
        </div>

        <Card className="p-8">
          <form className="space-y-6">
            <TextField 
              label="Email Address" 
              placeholder="name@example.com" 
              type="email"
              required 
            />
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-foreground/80 ml-1">Password</label>
                <Link to="/forgot-password" title="Forgot Password?" className="text-sm text-primary hover:underline">
                  Forgot?
                </Link>
              </div>
              <TextField 
                placeholder="••••••••" 
                type="password" 
                required 
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="remember" className="rounded border-white/10 bg-white/5" />
              <label htmlFor="remember" className="text-sm text-muted-foreground">Remember me for 30 days</label>
            </div>

            <Button className="w-full" size="lg">Log In</Button>
          </form>

          <div className="mt-8 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10 font-bold"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-transparent px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>

          <div className="mt-8">
            <Button variant="outline" className="w-full font-bold">
              <Chrome className="mr-2 w-4 h-4" /> Google
            </Button>
          </div>
        </Card>

        <p className="text-center mt-8 text-sm text-muted-foreground font-bold">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="text-primary hover:underline font-bold">
            Sign up
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default LoginPage;
