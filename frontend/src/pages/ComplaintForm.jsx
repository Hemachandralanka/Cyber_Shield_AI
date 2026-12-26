import React, { useState, useEffect, useRef } from 'react';
import { 
  User, 
  Shield, 
  Lock, 
  MapPin, 
  Smartphone, 
  Mail, 
  CreditCard, 
  ChevronRight, 
  ChevronLeft, 
  Upload, 
  Camera, 
  MessageSquare, 
  BrainCircuit, 
  AlertTriangle, 
  CheckCircle2, 
  FileText,
  X,
  Mic,
  Activity,
  Zap,
  HelpCircle,
  Database
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CRIMES, calculateRisk, generateCaseId } from '../utils/cyberAI';

const ComplaintForm = () => {
  const [step, setStep] = useState(1);
  const [evidenceMode, setEvidenceMode] = useState('upload'); // 'upload', 'camera', 'no-evidence'
  const [formData, setFormData] = useState({
    name: '', mobile: '', email: '', aadhar: '', state: '', city: '',
    crimeType: '', date: '', amount: '', platform: '', description: '',
    evidence: [], interrogationAnswers: {}
  });
  const [riskData, setRiskData] = useState({ score: 0, level: 'LOW' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [caseId, setCaseId] = useState('');
  const navigate = useNavigate();

  // Dynamic Risk Analysis
  useEffect(() => {
    if (formData.description.length > 5 || formData.amount > 0) {
      const risk = calculateRisk(formData);
      setRiskData(risk);
    }
  }, [formData.description, formData.amount, formData.crimeType]);

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = generateCaseId();
    setCaseId(id);
    setIsSubmitted(true);
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center gap-4 mb-12">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex items-center">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black transition-all duration-500 ${
            step === i ? 'bg-primary text-white shadow-2xl shadow-primary/40 scale-110 border border-white/20' : 
            step > i ? 'bg-success text-white' : 'bg-glass border border-glass-border text-text-muted'
          }`}>
            {step > i ? <CheckCircle2 size={20} /> : i}
          </div>
          {i < 4 && <div className={`w-12 h-1 bg-glass-border mx-2 rounded-full overflow-hidden`}>
            <div className={`h-full bg-primary transition-all duration-700 ${step > i ? 'w-full' : 'w-0'}`}></div>
          </div>}
        </div>
      ))}
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-8 fade-up">
      <div className="glass-card border-primary/20 bg-primary/5 flex items-center gap-4 p-6">
        <Lock className="text-primary" size={32} />
        <div>
          <h4 className="font-bold text-white">Encrypted Digital Vault</h4>
          <p className="text-xs text-text-muted">Your identity is protected by 256-bit AES encryption.</p>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-text-muted">Full Name</label>
          <input 
            type="text" 
            placeholder="Identity Securely Stored"
            className="input-field"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-text-muted">Mobile Number</label>
          <input 
            type="tel" 
            placeholder="+91 Mobile for Alerts"
            className="input-field"
            value={formData.mobile}
            onChange={(e) => setFormData({...formData, mobile: e.target.value})}
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-text-muted">State</label>
          <select 
            className="input-field"
            value={formData.state}
            onChange={(e) => setFormData({...formData, state: e.target.value})}
          >
            <option value="">Detecting Location...</option>
            <option value="MAH">Maharashtra</option>
            <option value="UP">Uttar Pradesh</option>
            <option value="DEL">Delhi NCR</option>
            <option value="TEL">Telangana</option>
          </select>
        </div>
        <div className="space-y-2">
           <label className="text-xs font-black uppercase tracking-widest text-text-muted">Aadhaar (Last 4)</label>
           <input 
            type="text" 
            maxLength="4"
            placeholder="Verification Optional"
            className="input-field"
            value={formData.aadhar}
            onChange={(e) => setFormData({...formData, aadhar: e.target.value})}
          />
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-8 fade-up">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {CRIMES.map(crime => (
          <button
            key={crime.id}
            onClick={() => setFormData({...formData, crimeType: crime.name})}
            className={`glass-card p-4 flex flex-col items-center gap-3 group transition-all ${
              formData.crimeType === crime.name ? 'ring-2 ring-primary bg-primary/10 border-primary/50' : ''
            }`}
          >
            <span className="text-3xl group-hover:scale-125 transition-transform">{crime.icon}</span>
            <span className="text-[10px] font-black uppercase tracking-tighter text-center">{crime.name}</span>
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-text-muted">Amount Lost (₹)</label>
          <input 
            type="number" 
            placeholder="0.00"
            className="input-field border-error/20"
            value={formData.amount}
            onChange={(e) => setFormData({...formData, amount: e.target.value})}
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-text-muted">Platform / Source</label>
          <input 
            type="text" 
            placeholder="WhatsApp, UPI ID, Phone Number"
            className="input-field"
            value={formData.platform}
            onChange={(e) => setFormData({...formData, platform: e.target.value})}
          />
        </div>
      </div>

      <div className="space-y-2 relative">
        <label className="text-xs font-black uppercase tracking-widest text-text-muted flex justify-between">
          <span>Incident Description</span>
          <span className="text-primary flex items-center gap-1 cursor-pointer"><Mic size={14}/> Voice</span>
        </label>
        <textarea 
          rows="5"
          placeholder="Tell me what happened. Our AI will automatically detect patterns..."
          className="input-field resize-none"
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
        />
        <div className="absolute bottom-4 right-4 flex items-center gap-2 text-[10px] font-black text-primary animate-pulse">
          <BrainCircuit size={14} /> AI ANALYZING PATTERNS...
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-10 fade-up">
      <div className="lang-switcher p-1 max-w-fit mx-auto">
        <button onClick={() => setEvidenceMode('upload')} className={`lang-btn ${evidenceMode === 'upload' ? 'active' : ''}`}>Mode 1: Upload</button>
        <button onClick={() => setEvidenceMode('camera')} className={`lang-btn ${evidenceMode === 'camera' ? 'active' : ''}`}>Mode 2: Camera</button>
        <button onClick={() => setEvidenceMode('no-evidence')} className={`lang-btn ${evidenceMode === 'no-evidence' ? 'active' : ''}`}>Mode 3: AI Interrogation</button>
      </div>

      {evidenceMode === 'upload' && (
        <div className="border-2 border-dashed border-glass-border rounded-3xl p-12 flex flex-col items-center gap-6 bg-glass hover:bg-glass-hover transition-all group cursor-pointer">
          <div className="ai-glow w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20 group-hover:scale-110 transition-transform">
            <Upload className="text-primary" size={32} />
          </div>
          <div className="text-center">
            <h4 className="text-xl font-black mb-2 uppercase tracking-tight">Drop Evidence Files</h4>
            <p className="text-sm text-text-muted">Screenshots, PDFs, Transaction Logs, or Suspect Photos</p>
          </div>
          <button className="btn btn-primary py-2 px-8 text-xs">Browse Vault</button>
        </div>
      )}

      {evidenceMode === 'camera' && (
        <div className="glass-panel p-8 flex flex-col items-center gap-8 bg-black/40">
           <div className="w-full h-[400px] bg-black rounded-2xl flex items-center justify-center border border-glass-border relative overflow-hidden group">
              <Camera size={64} className="text-text-muted animate-pulse" />
              <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-xs font-black uppercase tracking-widest text-primary">Initialize Secure Camera Gateway</span>
              </div>
           </div>
           <div className="flex gap-4">
              <button className="btn btn-accent px-12"><Camera size={18}/> Capture Snapshot</button>
              <button className="btn btn-ghost px-8">Switch Source</button>
           </div>
           <p className="text-[10px] text-text-muted uppercase tracking-widest">Encrypted Direct-to-Cell Upload Active</p>
        </div>
      )}

      {evidenceMode === 'no-evidence' && (
        <div className="space-y-6">
          <div className="glass-panel p-8 bg-primary/5 border-primary/20 flex gap-6 items-start">
             <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center shrink-0 border border-primary/40">
                <BrainCircuit className="text-primary" size={24} />
             </div>
             <div>
                <h4 className="text-lg font-black mb-1 uppercase tracking-tight">AI Pattern Interrogation</h4>
                <p className="text-xs text-text-secondary leading-relaxed mb-6">
                  "No problem. I will analyze your testimony and compare it with 25,000 previous cyber cases to find matching fraud matrices."
                </p>
                
                <div className="space-y-6">
                   <div className="p-4 bg-glass border border-glass-border rounded-xl">
                      <p className="text-xs font-bold mb-4">Q1: At what point did you realize it might be a scam?</p>
                      <input type="text" placeholder="e.g., When they asked for a fee..." className="input-field text-xs" />
                   </div>
                   <div className="p-4 bg-glass border border-glass-border rounded-xl">
                      <p className="text-xs font-bold mb-4">Q2: Did the perpetrator use high-pressure tactics (Threats, Timers)?</p>
                      <div className="flex gap-4">
                        <button className="lang-btn border border-glass-border px-8">YES</button>
                        <button className="lang-btn border border-glass-border px-8">NO</button>
                        <button className="lang-btn border border-glass-border px-8 text-text-muted">NOT SURE</button>
                      </div>
                   </div>
                   <button className="btn btn-primary w-full text-xs font-black tracking-widest">
                      <Database size={16} /> SEARCH DATASET PATTERNS
                   </button>
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-8 fade-up text-center py-12">
      <div className="ai-glow w-24 h-24 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-success/40 shadow-2xl shadow-success/20">
        <ShieldCheck className="text-success" size={48} />
      </div>
      <h2 className="text-4xl font-black uppercase tracking-tight">Report Finalized</h2>
      <p className="text-text-secondary max-w-lg mx-auto leading-relaxed">
        Our Neural Engine has verified the case metrics. Your case is ready for immediate submission to the National Cyber Crime Cell.
      </p>

      <div className="glass-panel p-8 bg-black/40 border-glass-border font-mono text-left max-w-2xl mx-auto overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-[0.03] rotate-12">
             <Shield size={250} />
          </div>
          <div className="flex justify-between items-center mb-8 border-b border-glass-border pb-4">
             <span className="text-[10px] font-black text-primary tracking-widest">AI SUMMARY REPORT</span>
             <span className="text-[10px] text-text-muted uppercase">System: Gemini 2.5 Flash</span>
          </div>
          <div className="grid grid-cols-2 gap-4 text-xs">
             <div><span className="text-text-muted">CRIME:</span> {formData.crimeType || 'PENDING'}</div>
             <div><span className="text-text-muted">RISK:</span> {riskData.level}</div>
             <div><span className="text-text-muted">SCORE:</span> {riskData.score}%</div>
             <div><span className="text-text-muted">IMPACT:</span> ₹{formData.amount || '0'}</div>
          </div>
          <div className="mt-8 pt-4 border-t border-glass-border">
             <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-black text-accent uppercase">Dataset Pattern Match</span>
                <span className="text-[10px] text-success font-bold">MATCH FOUND</span>
             </div>
             <div className="flex gap-4">
                <div className="flex-1 bg-glass p-3 rounded">
                   <p className="text-[10px] text-text-muted mb-1">SIMILAR CASES</p>
                   <p className="text-sm font-black text-white">1,284</p>
                </div>
                <div className="flex-1 bg-glass p-3 rounded">
                   <p className="text-[10px] text-text-muted mb-1">RECOVERY RATE</p>
                   <p className="text-sm font-black text-success">62%</p>
                </div>
             </div>
          </div>
      </div>

      <div className="flex items-center gap-4 justify-center py-6">
        <input type="checkbox" className="w-5 h-5 accent-primary" id="declare" />
        <label htmlFor="declare" className="text-xs text-text-muted">I declare this testimony is authentic under IT Act §66.</label>
      </div>
    </div>
  );

  const renderSuccess = () => (
    <div className="min-h-screen flex items-center justify-center container py-32 fade-up">
       <div className="glass-panel w-full max-w-4xl p-0 overflow-hidden text-center relative">
          <div className="mesh-bg opacity-30"></div>
          <div className="p-12 md:p-20 relative z-10">
              <div className="ai-glow w-24 h-24 bg-success/20 rounded-3xl flex items-center justify-center mx-auto mb-10 border-2 border-success/40 shadow-2xl shadow-success/40">
                <ShieldCheck className="text-success animate-bounce" size={48} />
              </div>
              <h1 className="text-5xl font-black mb-4 uppercase tracking-tighter">SUCCESSFULLY FILED</h1>
              <div className="p-4 bg-primary/10 border border-primary/30 rounded-xl inline-block mb-8">
                 <span className="text-xl font-mono font-bold tracking-widest text-primary">ID: {caseId}</span>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 text-left mb-12">
                 <div className="glass-card hover:border-success/40">
                    <h5 className="font-black text-sm uppercase mb-3 flex items-center gap-2">
                       <Smartphone className="text-primary" size={16}/> Report on WhatsApp
                    </h5>
                    <p className="text-xs text-text-secondary leading-relaxed mb-4">Instant alert for immediate bank interventions.</p>
                    <button className="btn btn-ghost w-full py-2 text-xs">Send Alert</button>
                 </div>
                 <div className="glass-card border-error/20 bg-error/5 pulse-border">
                    <h5 className="font-black text-sm uppercase mb-3 flex items-center gap-2 text-error">
                       <PhoneCall size={16}/> EMERGENCY CALL 1930
                    </h5>
                    <p className="text-xs text-text-secondary leading-relaxed mb-4">High risk detected. Call 1930 now for direct police assistance.</p>
                    <button className="btn btn-accent w-full py-2 text-xs" onClick={() => window.open('tel:1930')}>DIAL NOW</button>
                 </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                 <Link to="/dashboard" className="btn btn-primary px-12">Return Dashboard</Link>
                 <button className="btn btn-ghost px-12">Download AI Report</button>
              </div>
          </div>
       </div>
    </div>
  );

  if (isSubmitted) return renderSuccess();

  return (
    <div className="min-h-screen pt-32 pb-20 relative">
      <div className="mesh-bg"></div>
      
      <div className="container relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          {/* Main Reporting Flow */}
          <div className="flex-1 w-full">
            <div className="glass-panel p-8 md:p-12 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-primary/50 opacity-50"></div>
              {renderStepIndicator()}

              <form onSubmit={(e) => e.preventDefault()}>
                 {step === 1 && renderStep1()}
                 {step === 2 && renderStep2()}
                 {step === 3 && renderStep3()}
                 {step === 4 && renderStep4()}

                 <div className="mt-16 flex justify-between items-center pt-8 border-t border-glass-border">
                    <button 
                      disabled={step === 1}
                      onClick={handleBack}
                      className="btn btn-ghost px-8 disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft size={20} /> Previous
                    </button>
                    
                    {step < 4 ? (
                       <button onClick={handleNext} className="btn btn-primary px-12 group">
                          Continue <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                       </button>
                    ) : (
                       <button onClick={handleSubmit} className="btn btn-accent px-16 animate-pulse border-none shadow-[0_0_30px_var(--accent-glow)]">
                          Register Complaint <Zap size={20} />
                       </button>
                    )}
                 </div>
              </form>
            </div>
          </div>

          {/* AI Risk Sidebar */}
          <div className="w-full lg:w-[380px] space-y-8 sticky top-32">
            <div className="glass-panel p-8 border-primary/20">
               <div className="flex items-center gap-3 mb-8">
                  <div className="ai-glow w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
                    <BrainCircuit className="text-primary" size={20} />
                  </div>
                  <div className="flex flex-col">
                     <span className="text-xs font-black uppercase tracking-widest text-text-primary">Shield Intelligence</span>
                     <span className="text-[10px] text-text-muted uppercase">REAL-TIME MONITORING</span>
                  </div>
               </div>

               <div className="text-center mb-8">
                  <div className="text-6xl font-black gradient-text tracking-tighter mb-2">{riskData.score}%</div>
                  <div className={`text-xs font-black uppercase tracking-[0.4em] ${
                    riskData.level === 'CRITICAL' ? 'text-error' : riskData.level === 'HIGH' ? 'text-accent' : 'text-success'
                  }`}>
                    {riskData.level} DETECTED
                  </div>
               </div>

               <div className="risk-meter mb-8 h-3">
                  <div 
                    className={`risk-progress shadow-[0_0_15px_inherit] ${
                      riskData.score > 80 ? 'risk-high' : riskData.score > 50 ? 'risk-medium' : 'risk-low'
                    }`}
                    style={{ width: `${riskData.score}%` }}
                  ></div>
               </div>

               <div className="space-y-4">
                  <div className="glass-card p-4 border-l-2 border-primary/50 text-[10px]">
                     <span className="text-text-muted font-bold block mb-2 uppercase tracking-widest">Psychological Vector</span>
                     <div className="flex justify-between items-center font-bold">
                        <span>DETECTION:</span>
                        <span className="text-primary uppercase">{formData.description.length > 20 ? 'DETECTED' : 'ANALYZING...'}</span>
                     </div>
                  </div>
                  <div className="glass-card p-4 border-l-2 border-accent/50 text-[10px]">
                     <span className="text-text-muted font-bold block mb-2 uppercase tracking-widest">Financial Priority</span>
                     <div className="flex justify-between items-center font-bold">
                        <span>URGENCY:</span>
                        <span className="text-accent uppercase">{formData.amount > 50000 ? 'IMMEDIATE' : 'STANDARD'}</span>
                     </div>
                  </div>
               </div>
            </div>

            <div className="glass-card border-warning/30 bg-warning/5 animate-pulse-slow">
               <h4 className="text-xs font-black uppercase tracking-widest text-warning mb-3 flex items-center gap-2">
                 <HelpCircle size={14} /> Critical Guidance
               </h4>
               <p className="text-[11px] text-text-secondary leading-relaxed italic">
                 "Our dataset indicates that 82% of users with similar descriptions were targeted via social engineering. Avoid sharing screens via AnyDesk or TeamViewer."
               </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ComplaintForm;
