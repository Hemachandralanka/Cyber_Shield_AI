import React from 'react';
import { 
  Shield, 
  ChevronRight, 
  LogIn, 
  UserPlus, 
  FileText, 
  PhoneCall, 
  BrainCircuit, 
  ShieldCheck, 
  Activity, 
  Globe, 
  MessageSquare,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="relative min-h-screen pt-24 overflow-hidden">
      <div className="mesh-bg"></div>
      
      {/* Hero Section */}
      <section className="container py-20 lg:py-32 flex flex-col items-center text-center relative z-10">
        <div className="ai-glow w-24 h-24 bg-primary/20 rounded-3xl flex items-center justify-center mb-8 fade-up shadow-2xl shadow-primary/40 border border-primary/30">
          <Shield className="text-primary animate-pulse" size={48} />
        </div>
        
        <h1 className="heading-xl bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent mb-6 fade-up">
          CyberShield AI
        </h1>
        <p className="text-xl md:text-2xl text-text-secondary max-w-2xl mb-12 fade-up" style={{ animationDelay: '0.1s' }}>
          "AI-Powered Cyber Crime Protection Platform"
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-4 fade-up" style={{ animationDelay: '0.2s' }}>
          <Link to="/auth" className="btn btn-ghost px-8">
            <LogIn size={20} /> Login
          </Link>
          <Link to="/auth" className="btn btn-ghost px-8">
            <UserPlus size={20} /> Register
          </Link>
          <Link to="/file-complaint" className="btn btn-primary px-10 group">
            <FileText size={20} /> File Complaint
            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <button className="btn btn-accent px-8" onClick={() => window.open('tel:1930')}>
            <PhoneCall size={20} /> Emergency 1930
          </button>
        </div>
      </section>

      {/* Stats Section with Glass Cards */}
      <section className="container py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-card hover:border-primary/50 group transition-all duration-500">
            <h3 className="text-4xl font-black text-primary mb-2">₹47K Cr</h3>
            <p className="text-sm text-text-muted font-bold tracking-widest uppercase">FRAUD REPORTED</p>
            <div className="h-1 w-0 group-hover:w-full bg-primary mt-4 transition-all duration-700"></div>
          </div>
          <div className="glass-card hover:border-accent/50 group transition-all duration-500">
            <h3 className="text-4xl font-black text-accent mb-2">12.4L+</h3>
            <p className="text-sm text-text-muted font-bold tracking-widest uppercase">COMPLAINTS FILED</p>
            <div className="h-1 w-0 group-hover:w-full bg-accent mt-4 transition-all duration-700"></div>
          </div>
          <div className="glass-card hover:border-success/50 group transition-all duration-500">
            <h3 className="text-4xl font-black text-success mb-2">30 MIN</h3>
            <p className="text-sm text-text-muted font-bold tracking-widest uppercase">RESPONSE TIME</p>
            <div className="h-1 w-0 group-hover:w-full bg-success mt-4 transition-all duration-700"></div>
          </div>
          <div className="glass-card hover:border-warning/50 group transition-all duration-500">
            <h3 className="text-4xl font-black text-warning mb-2">72%</h3>
            <p className="text-sm text-text-muted font-bold tracking-widest uppercase">RECOVERY RATE</p>
            <div className="h-1 w-0 group-hover:w-full bg-warning mt-4 transition-all duration-700"></div>
          </div>
        </div>
      </section>

      {/* Feature Grid: Cyber Highlights */}
      <section className="container py-24 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
          <div className="max-w-xl text-left">
            <span className="text-primary font-bold tracking-widest uppercase text-xs">Features Overview</span>
            <h2 className="text-4xl font-black mt-2">Modern AI Shielding</h2>
          </div>
          <p className="text-text-muted max-w-sm text-right">
            Advanced neural patterns matching 25k+ historical cyber cases for predictive protection.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="glass-panel p-1 group">
            <div className="bg-[#0a0a0a]/60 p-8 rounded-[inherit] h-full flex flex-col">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-primary/20">
                <BrainCircuit className="text-primary" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">AI Risk Analysis</h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-6">Real-time risk scoring using Gemini 2.5 Flash to detect financial and psychological distress.</p>
              <div className="mt-auto flex items-center gap-2 text-primary font-bold text-xs uppercase cursor-pointer">
                <span>See Analytics</span> <ArrowRight size={14} />
              </div>
            </div>
          </div>

          <div className="glass-panel p-1 group">
            <div className="bg-[#0a0a0a]/60 p-8 rounded-[inherit] h-full flex flex-col">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-accent/20">
                <MessageSquare className="text-accent" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Hyper-Multilingual</h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-6">Support for Hindi, Telugu, Tamil & more. Speak naturally in your own language.</p>
              <div className="mt-auto flex items-center gap-2 text-accent font-bold text-xs uppercase cursor-pointer">
                <span>Select Language</span> <ArrowRight size={14} />
              </div>
            </div>
          </div>

          <div className="glass-panel p-1 group">
            <div className="bg-[#0a0a0a]/60 p-8 rounded-[inherit] h-full flex flex-col">
              <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-success/20">
                <ShieldCheck className="text-success" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Live Heatmap</h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-6">Visual tracking of UPI fraud and Phishing hotspots across India in real-time.</p>
              <div className="mt-auto flex items-center gap-2 text-success font-bold text-xs uppercase cursor-pointer">
                <Link to="/analysis" className="flex items-center gap-2"><span>Open Map</span> <ArrowRight size={14} /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
