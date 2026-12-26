import React from 'react';
import { 
  FileText, 
  Upload, 
  Search, 
  BrainCircuit, 
  PhoneCall, 
  AlertTriangle,
  Clock,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const recentCases = [
    { id: 'CYB-2025-8842', type: 'UPI Fraud', status: 'Bank Alert Raised', date: '2 hours ago', risk: 'HIGH' },
    { id: 'CYB-2025-7210', type: 'Phishing', status: 'Analysis Complete', date: 'Yesterday', risk: 'MEDIUM' }
  ];

  return (
    <div className="container py-12 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Welcome Back, User</h1>
          <p className="text-text-muted">You are in a safe, AI-monitored environment.</p>
        </div>
        <div className="bg-success/10 border border-success/20 px-4 py-2 rounded-lg flex items-center gap-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="text-sm font-semibold text-success">AI System Active</span>
        </div>
      </div>

      {/* Action Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <Link to="/file-complaint" className="cyber-card group p-8 border-primary/20 bg-surface/40 hover:bg-primary/5">
          <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <FileText className="text-primary" size={28} />
          </div>
          <h3 className="text-xl mb-2">File Complaint</h3>
          <p className="text-sm text-text-muted mb-6">Start a new 4-step report with real-time AI assistance.</p>
          <div className="flex items-center text-primary text-sm font-bold group-hover:gap-2 transition-all">
            <span>Report Now</span>
            <ChevronRight size={16} />
          </div>
        </Link>

        <Link to="/analysis" className="cyber-card group p-8 border-accent/20 bg-surface/40 hover:bg-accent/5">
          <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <BrainCircuit className="text-accent" size={28} />
          </div>
          <h3 className="text-xl mb-2">AI Scam Analyzer</h3>
          <p className="text-sm text-text-muted mb-6">Check suspicious UPI IDs, URLs, or phone numbers in our database.</p>
          <div className="flex items-center text-accent text-sm font-bold group-hover:gap-2 transition-all">
            <span>Analyze Scam</span>
            <ChevronRight size={16} />
          </div>
        </Link>

        <div className="cyber-card group p-8 border-warning/20 bg-surface/40 hover:bg-warning/5 cursor-pointer">
          <div className="w-14 h-14 bg-warning/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <PhoneCall className="text-warning" size={28} />
          </div>
          <h3 className="text-xl mb-2">Emergency Helpline</h3>
          <p className="text-sm text-text-muted mb-6">Immediate protocol for high-distress cases. Call 1930.</p>
          <div className="flex items-center text-warning text-sm font-bold group-hover:gap-2 transition-all">
            <span>Get Support</span>
            <ChevronRight size={16} />
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Cases */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Recent Cases</h2>
            <button className="text-sm text-primary hover:underline">View All</button>
          </div>
          
          <div className="space-y-4">
            {recentCases.map((caseItem) => (
              <div key={caseItem.id} className="cyber-card p-6 bg-surface/30 border-glass-border flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex gap-4 items-center">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    caseItem.risk === 'HIGH' ? 'bg-error/10 text-error' : 'bg-warning/10 text-warning'
                  }`}>
                    <AlertTriangle size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold">{caseItem.id} ({caseItem.type})</h4>
                    <p className="text-sm text-text-muted flex items-center gap-2">
                      <Clock size={14} /> {caseItem.date}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <span className="text-sm px-3 py-1 bg-glass border border-glass-border rounded-full">
                    {caseItem.status}
                  </span>
                  <button className="btn btn-outline p-2 rounded-lg">
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Readiness Sidebar */}
        <div className="cyber-card bg-primary/5 border-primary/10">
          <div className="flex items-center gap-3 mb-6">
            <BrainCircuit className="text-primary" size={24} />
            <h3 className="font-bold">AI Case Insights</h3>
          </div>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-text-muted uppercase">Recovery Potential</span>
                <span className="text-success font-bold">78%</span>
              </div>
              <div className="h-2 w-full bg-glass rounded-full overflow-hidden">
                <div className="h-full bg-success w-[78%]"></div>
              </div>
            </div>
            
            <div className="p-4 bg-black/20 rounded-lg border border-glass-border">
              <p className="text-xs text-text-muted leading-relaxed italic">
                "Based on 25,000 cases, filing within the first 24 hours increases your success rate by 45%. Your current documentation level is optimal."
              </p>
            </div>

            <button className="btn btn-primary w-full text-sm">
              <BrainCircuit size={16} />
              <span>Generate AI Summary</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
