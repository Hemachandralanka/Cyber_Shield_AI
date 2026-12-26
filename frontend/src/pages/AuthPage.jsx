import React, { useState } from 'react';
import { Mail, Lock, Phone, ArrowRight, ShieldCheck, Github } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showOTP, setShowOTP] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    mobile: '',
    password: '',
    otp: ''
  });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      navigate('/dashboard');
    } else if (!showOTP) {
      setShowOTP(true);
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 animate-fade-in py-12">
      <div className="cyber-card w-full max-w-md p-8 border-primary/20 bg-surface/50">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/20">
            <ShieldCheck className="text-primary" size={32} />
          </div>
          <h2 className="text-3xl font-bold mb-2">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-text-muted">
            {isLogin ? 'Enter your details to access CyberShield AI' : 'Join a safe space for cybercrime reporting'}
          </p>
        </div>

        {!showOTP ? (
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-muted flex items-center gap-2">
                <Mail size={16} /> Email Address
              </label>
              <input 
                type="email" 
                required
                className="w-full bg-surface-light border border-glass-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                placeholder="name@example.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-text-muted flex items-center gap-2">
                <Phone size={16} /> Mobile Number
              </label>
              <input 
                type="tel" 
                required
                className="w-full bg-surface-light border border-glass-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                placeholder="+91 XXXXX XXXXX"
                value={formData.mobile}
                onChange={(e) => setFormData({...formData, mobile: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-text-muted flex items-center gap-2">
                <Lock size={16} /> Password
              </label>
              <input 
                type="password" 
                required
                className="w-full bg-surface-light border border-glass-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>

            <button type="submit" className="btn btn-primary w-full py-4 group">
              <span>{isLogin ? 'Login' : 'Send OTP'}</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        ) : (
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="text-center mb-6">
              <p className="text-sm text-text-muted mb-4">
                We've sent a 6-digit verification code to
                <br />
                <span className="text-text font-medium">{formData.mobile}</span>
              </p>
              <div className="flex justify-center gap-2">
                {[1,2,3,4,5,6].map((i) => (
                  <input
                    key={i}
                    type="text"
                    maxLength="1"
                    className="w-10 h-12 bg-surface-light border border-glass-border rounded-lg text-center text-xl font-bold focus:border-primary focus:outline-none"
                    required={i === 1}
                  />
                ))}
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-full py-4">
              <span>Verify & Complete</span>
            </button>
            <button 
              type="button" 
              onClick={() => setShowOTP(false)}
              className="text-sm text-primary hover:underline w-full text-center"
            >
              Change Mobile Number
            </button>
          </form>
        )}

        <div className="mt-8 pt-8 border-t border-glass-border">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="w-full text-center text-sm text-text-muted hover:text-primary transition-colors"
          >
            {isLogin ? "Don't have an account? Create one" : "Already have an account? Login"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
