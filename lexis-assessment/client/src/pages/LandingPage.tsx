import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Headphones, Mic, Globe, BarChart3, Shield, Award, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <span className="text-2xl font-bold tracking-tight">Lexis</span>
          </div>
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#modules" className="hover:text-primary transition-colors">Modules</a>
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <Link to="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link to="/register">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-wider mb-6 border border-primary/20">
              POWERED BY ADVANCED AI
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-8 leading-[1.1]">
              The Future of <br />
              <span className="text-gradient">English Assessment</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
              Verify your language proficiency with our state-of-the-art AI platform. 
              Real-time analysis, accurate scoring, and industry-recognized certification.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/register">
                <Button size="lg" className="w-full sm:w-auto text-lg px-10">
                  Start Assessment <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                View Sample Report
              </Button>
            </div>
          </motion.div>

          {/* Hero Image Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-20 relative px-4"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden border border-white/20 shadow-2xl shadow-purple-500/10">
              <img 
                src="/lexis_dashboard_mockup.png" 
                alt="Lexis Dashboard" 
                className="w-full h-auto"
              />
            </div>
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-primary/20 blur-[120px] -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Users', value: '100K+' },
              { label: 'Tests Taken', value: '500K+' },
              { label: 'Accuracy', value: '99.2%' },
              { label: 'Countries', value: '150+' },
            ].map((stat, i) => (
              <div key={i}>
                <h3 className="text-4xl font-bold mb-1">{stat.value}</h3>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">Precision Engineering</h2>
            <p className="text-muted-foreground">Every detail of our engine is built for accuracy and speed.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:scale-[1.02]">
              <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-500 mb-6">
                <Mic className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Speech Recognition</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Advanced pronunciation analysis using deep learning models to evaluate fluency, intonation, and rhythm.
              </p>
            </Card>
            <Card className="hover:scale-[1.02]">
              <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-500 mb-6">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">AI-Proctoring</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Ensuring integrity with automated monitoring, camera checks, and audio environment analysis.
              </p>
            </Card>
            <Card className="hover:scale-[1.02]">
              <div className="w-12 h-12 rounded-lg bg-pink-500/20 flex items-center justify-center text-pink-500 mb-6">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Real-time Analytics</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Instant score calculation with detailed breakdown across vocabulary, grammar, and listening skills.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 premium-gradient rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">L</span>
            </div>
            <span className="text-xl font-bold tracking-tight">Lexis</span>
          </div>
          <div className="flex space-x-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Support</a>
            <a href="#" className="hover:text-foreground">API</a>
          </div>
          <p className="text-sm text-muted-foreground">© 2026 Lexis AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
