import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, LayoutDashboard, FileText, BarChart3, LogIn, Globe } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const [lang, setLang] = React.useState('EN');

  const isActive = (path) => location.pathname === path;

  const languages = [
    { code: 'EN', name: 'English' },
    { code: 'HI', name: 'Hindi' },
    { code: 'TE', name: 'Telugu' },
    { code: 'TA', name: 'Tamil' },
    { code: 'BN', name: 'Bengali' },
    { code: 'MR', name: 'Marathi' }
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4">
      <div className="container glass-panel py-3 px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="ai-glow w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform">
            <Shield className="text-primary" size={24} />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black gradient-text tracking-tight uppercase">CyberShield AI</span>
            <span className="text-[10px] text-text-muted font-bold tracking-widest leading-none">PROTECTION PLATFORM</span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          <div className="flex gap-4">
            <Link to="/dashboard" className={`nav-link text-sm font-semibold flex items-center gap-2 ${isActive('/dashboard') ? 'text-primary' : 'text-text-secondary hover:text-white'}`}>
              <LayoutDashboard size={18} /> Dashboard
            </Link>
            <Link to="/file-complaint" className={`nav-link text-sm font-semibold flex items-center gap-2 ${isActive('/file-complaint') ? 'text-primary' : 'text-text-secondary hover:text-white'}`}>
              <FileText size={18} /> Report
            </Link>
            <Link to="/analysis" className={`nav-link text-sm font-semibold flex items-center gap-2 ${isActive('/analysis') ? 'text-primary' : 'text-text-secondary hover:text-white'}`}>
              <BarChart3 size={18} /> Heatmap
            </Link>
          </div>

          <div className="h-6 w-[1px] bg-glass-border"></div>

          <div className="lang-switcher">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`lang-btn ${lang === l.code ? 'active' : ''}`}
                title={l.name}
              >
                {l.code}
              </button>
            ))}
          </div>

          <Link to="/auth" className="btn btn-primary py-2 px-5 text-sm">
            <LogIn size={16} />
            <span>Login</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
