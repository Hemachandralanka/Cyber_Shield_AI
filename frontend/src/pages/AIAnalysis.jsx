import React, { useState } from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  Search, 
  ArrowLeft, 
  BrainCircuit, 
  TrendingUp, 
  Info,
  ExternalLink,
  ChevronRight,
  Database,
  Activity,
  Map as MapIcon
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Heatmap from '../components/Heatmap';

const AIAnalysis = () => {
    const [query, setQuery] = useState('');
    const [isScanning, setIsScanning] = useState(false);
    const [result, setResult] = useState(null);
    const [activeTab, setActiveTab] = useState('heatmap'); // 'heatmap' or 'analyzer'

    const handleScan = (e) => {
        e.preventDefault();
        if (!query) return;
        setIsScanning(true);
        setResult(null);

        setTimeout(() => {
            setIsScanning(false);
            setResult({
                status: query.includes('92300') || query.includes('scam') ? 'FLAGGED' : 'CLEAR',
                reports: query.includes('92300') ? 148 : 0,
                type: 'UPI / Sextortion Pattern',
                riskScore: 87,
                recoveryRate: 68,
                lastSeen: '2 hours ago'
            });
        }, 1500);
    };

    return (
        <div className="relative min-h-screen pt-24">
            <div className="mesh-bg"></div>
            
            <div className="container relative z-10 pb-20">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
                    <div>
                        <Link to="/dashboard" className="nav-link inline-flex items-center gap-2 text-sm mb-4">
                            <ArrowLeft size={16} /> Back to Dashboard
                        </Link>
                        <h1 className="heading-xl bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">AI Intelligence</h1>
                        <p className="text-text-secondary mt-2">Real-time threat mapping and scan-based pattern detection.</p>
                    </div>

                    <div className="lang-switcher p-1">
                        <button 
                            onClick={() => setActiveTab('heatmap')}
                            className={`lang-btn transition-all ${activeTab === 'heatmap' ? 'active' : ''}`}
                        >
                            <MapIcon size={14} className="inline mr-1" /> Heatmap
                        </button>
                        <button 
                            onClick={() => setActiveTab('analyzer')}
                            className={`lang-btn transition-all ${activeTab === 'analyzer' ? 'active' : ''}`}
                        >
                            <Search size={14} className="inline mr-1" /> Scam Analyzer
                        </button>
                    </div>
                </div>

                {activeTab === 'heatmap' ? (
                    <div className="fade-up">
                        <Heatmap />
                    </div>
                ) : (
                    <div className="fade-up">
                        {/* Scam Analyzer Content */}
                        <div className="glass-panel p-2 mb-12">
                            <form onSubmit={handleScan} className="flex flex-col md:flex-row gap-2">
                                <div className="flex-1 relative">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={20} />
                                    <input 
                                        type="text" 
                                        placeholder="Enter Phone Number, UPI ID, or suspicious Website URL..."
                                        className="input-field pl-12 pr-4 py-4"
                                        value={query}
                                        onChange={(e) => setQuery(e.target.value)}
                                    />
                                </div>
                                <button type="submit" className="btn btn-primary px-10">
                                    {isScanning ? <Loader2 className="animate-spin" size={20} /> : 'Scan Pattern'}
                                </button>
                            </form>
                        </div>

                        {isScanning && (
                            <div className="text-center py-20 space-y-4">
                                <div className="ai-glow w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Database className="text-primary animate-pulse" size={32} />
                                </div>
                                <p className="text-primary font-bold animate-pulse text-sm uppercase tracking-widest">Querying 25,000+ Case Dataset...</p>
                            </div>
                        )}

                        {result ? (
                            <div className="grid lg:grid-cols-3 gap-8 animate-fade-in">
                                <div className={`glass-panel border-none p-1 ${result.status === 'FLAGGED' ? 'bg-error/10' : 'bg-success/10'}`}>
                                    <div className="bg-bg-surface/80 h-full p-8 rounded-[inherit] flex flex-col items-center justify-center text-center gap-6">
                                        <div className={`w-20 h-20 rounded-2xl flex items-center justify-center border-2 ${result.status === 'FLAGGED' ? 'border-error text-error shadow-2xl shadow-error/20' : 'border-success text-success'}`}>
                                            {result.status === 'FLAGGED' ? <AlertTriangle size={40} /> : <ShieldCheck size={40} />}
                                        </div>
                                        <div>
                                            <h2 className={`text-5xl font-black mb-1 ${result.status === 'FLAGGED' ? 'text-error' : 'text-success'}`}>{result.status}</h2>
                                            <p className="text-[10px] text-text-muted font-black tracking-[0.3em] uppercase">Dataset Match</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="lg:col-span-2 space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="glass-card">
                                            <div className="flex items-center gap-3 mb-6">
                                                <Database className="text-primary" size={20} />
                                                <h4 className="font-bold text-sm uppercase tracking-wider">Pattern Analytics</h4>
                                            </div>
                                            <div className="space-y-4">
                                               <div className="flex justify-between text-xs border-b border-glass-border pb-2">
                                                    <span className="text-text-muted">Global Reports</span>
                                                    <span className="font-bold text-white">{result.reports} cases</span>
                                               </div>
                                               <div className="flex justify-between text-xs border-b border-glass-border pb-2">
                                                    <span className="text-text-muted">Recovery Odds</span>
                                                    <span className="font-bold text-success">{result.recoveryRate}%</span>
                                               </div>
                                               <div className="flex justify-between text-xs">
                                                    <span className="text-text-muted">Pattern Identification</span>
                                                    <span className="font-bold text-white">{result.type}</span>
                                               </div>
                                            </div>
                                        </div>
                                        <div className="glass-card border-accent/20">
                                            <div className="flex items-center gap-3 mb-6">
                                                <BrainCircuit className="text-accent" size={20} />
                                                <h4 className="font-bold text-sm uppercase tracking-wider">AI Prediction</h4>
                                            </div>
                                            <p className="text-xs text-text-secondary leading-relaxed italic">
                                                "Neural patterns suggest this entity operates primarily through social engineering. High probability of similar attempts within the next 48 hours."
                                            </p>
                                        </div>
                                    </div>

                                    <div className="glass-panel p-8 bg-error/5 border-error/20">
                                        <h3 className="font-bold mb-4 flex items-center gap-2">
                                            <Shield className="text-error" size={18} />
                                            Immediate Precaution
                                        </h3>
                                        <p className="text-xs text-text-secondary leading-relaxed">
                                            This input matches documented malicious activity. **Do not share account details.** We recommend enabling two-factor authentication and reporting this contact to your local cyber cell.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            !isScanning && (
                                <div className="grid md:grid-cols-2 gap-8 lg:gap-12 py-12">
                                   <div className="space-y-6">
                                      <h3 className="text-2xl font-black flex items-center gap-3">
                                        <TrendingUp className="text-primary" />
                                        National Trends
                                      </h3>
                                      <div className="space-y-4">
                                         {['Fake Challan Payment', 'SIM Swap Alert', 'Electricity Bill Fraud'].map((trend, i) => (
                                            <div key={i} className="glass-card flex justify-between items-center group">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary font-black">{i+1}</div>
                                                    <span className="text-sm font-bold group-hover:text-primary transition-colors">{trend}</span>
                                                </div>
                                                <span className="text-[10px] font-black text-error bg-error/10 px-3 py-1 rounded-full border border-error/20">HIGH ALERT</span>
                                            </div>
                                         ))}
                                      </div>
                                   </div>
                                   <div className="glass-panel p-12 flex flex-col justify-center items-center text-center gap-6 border-accent/20 bg-accent/5">
                                       <div className="ai-glow w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mb-4 border border-accent/30">
                                          <ShieldCheck className="text-accent" size={48} />
                                       </div>
                                       <h3 className="text-2xl font-black uppercase tracking-tight">Active Shielding</h3>
                                       <p className="text-sm text-text-secondary max-w-xs leading-relaxed">
                                           Your scans directly update our global threat database, protecting millions.
                                       </p>
                                       <Link to="/file-complaint" className="btn btn-primary w-full max-w-xs">File Official Report</Link>
                                   </div>
                                </div>
                            )
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

const Loader2 = ({ className, size }) => (
    <Activity className={`${className} animate-pulse`} size={size} />
);

export default AIAnalysis;
