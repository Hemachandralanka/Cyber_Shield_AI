import React from 'react';
import { Shield, AlertTriangle, Info, Map as MapIcon, TrendingUp } from 'lucide-react';

const Heatmap = () => {
  const hotspots = [
    { city: 'MUMBAI', category: 'UPI FRAUD', count: 1242, risk: 'HIGH', top: '70%', left: '30%' },
    { city: 'DELHI NCR', category: 'PHISHING', count: 2108, risk: 'CRITICAL', top: '30%', left: '42%' },
    { city: 'HYDERABAD', category: 'ROMANCE SCAM', count: 854, risk: 'MEDIUM', top: '75%', left: '45%' },
    { city: 'BENGALURU', category: 'JOB FRAUD', count: 1102, risk: 'HIGH', top: '85%', left: '40%' },
    { city: 'KOLKATA', category: 'SEXTORTION', count: 642, risk: 'HIGH', top: '55%', left: '75%' }
  ];

  return (
    <div className="container py-12 animate-fade-in relative z-10">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Statistics Sidebar */}
        <div className="w-full lg:w-1/3 space-y-6">
          <div className="glass-panel p-8">
            <h2 className="text-2xl font-black mb-4 flex items-center gap-3">
              <Activity className="text-primary" size={24} />
              Hotspot Analysis
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed mb-8">
              Live neural mapping of reported cybercrimes in the last 24 hours. Data processed via Gemini 2.5 Flash from 25,000+ case patterns.
            </p>
            
            <div className="space-y-4">
              {hotspots.map((spot, i) => (
                <div key={i} className="glass-card p-4 border-l-4 hover:translate-x-2" style={{ borderLeftColor: spot.risk === 'CRITICAL' ? 'var(--error)' : spot.risk === 'HIGH' ? 'var(--accent)' : 'var(--warning)' }}>
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-black tracking-widest text-text-muted">{spot.city}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${spot.risk === 'CRITICAL' ? 'bg-error/20 text-error' : 'bg-accent/20 text-accent'}`}>
                      {spot.risk}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold">{spot.category}</span>
                    <span className="text-xs font-mono">{spot.count} cases</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card border-success/30 bg-success/5">
             <div className="flex items-center gap-3 mb-2">
                <ShieldCheck className="text-success" size={20} />
                <h4 className="text-sm font-bold">Threat Mitigation</h4>
             </div>
             <p className="text-xs text-text-secondary">
               Proactive blocking of 412 fraudulent UPI endpoints initiated in the last 15 minutes.
             </p>
          </div>
        </div>

        {/* Heatmap Visualization Container */}
        <div className="flex-1 glass-panel p-8 h-[700px] relative overflow-hidden group">
          <div className="absolute top-6 left-6 z-20">
             <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
               Live India Neural Map
             </span>
          </div>

          {/* Map Mockup SVG - Abstract India Shape */}
          <div className="w-full h-full flex items-center justify-center opacity-40 group-hover:opacity-60 transition-opacity">
            <svg viewBox="0 0 500 600" className="w-[80%] h-[90%] drop-shadow-[0_0_30px_var(--primary-glow)]">
              <path 
                d="M150,100 L250,50 L350,120 L380,250 L450,350 L420,450 L350,550 L250,580 L150,550 L80,450 L50,300 L80,150 Z" 
                fill="none" 
                stroke="var(--primary)" 
                strokeWidth="2"
                strokeDasharray="10 5"
                className="animate-pulse"
              />
              <path 
                d="M160,110 L240,60 L340,130 L370,260 L440,360 L410,460 L340,540 L240,570 L160,540 L90,460 L60,310 L90,160 Z" 
                fill="var(--primary)" 
                fillOpacity="0.05"
              />
            </svg>
          </div>

          {/* Hotspot Pulsing Elements */}
          {hotspots.map((spot, i) => (
            <div 
              key={i} 
              className="absolute z-30 flex items-center justify-center group/spot" 
              style={{ top: spot.top, left: spot.left }}
            >
              <div className={`absolute w-12 h-12 rounded-full animate-ping opacity-40 ${spot.risk === 'CRITICAL' ? 'bg-error' : 'bg-accent'}`}></div>
              <div className={`w-4 h-4 rounded-full border-2 border-white shadow-xl ${spot.risk === 'CRITICAL' ? 'bg-error' : 'bg-accent'} relative z-40`}></div>
              
              {/* Tooltip */}
              <div className="absolute bottom-full mb-3 hidden group-hover/spot:block w-40 animate-fade-up">
                <div className="glass-panel p-3 text-[10px] border-primary/40 bg-black/90">
                  <p className="font-black text-white mb-1 uppercase tracking-widest">{spot.city}</p>
                  <p className="text-text-muted uppercase mb-2">{spot.category}</p>
                  <div className="risk-meter mb-1">
                    <div className={`risk-progress ${spot.risk === 'CRITICAL' ? 'risk-high w-full' : 'risk-medium w-[70%]'}`}></div>
                  </div>
                  <p className="text-right text-primary font-bold">{spot.count} REFORTS</p>
                </div>
              </div>
            </div>
          ))}

          {/* Legend */}
          <div className="absolute bottom-6 right-6 glass-card p-3 flex flex-col gap-2 max-w-[150px]">
             <div className="flex items-center gap-2 text-[10px] font-bold">
                <div className="w-2 h-2 rounded-full bg-error"></div> CRITICAL (800+)
             </div>
             <div className="flex items-center gap-2 text-[10px] font-bold">
                <div className="w-2 h-2 rounded-full bg-accent"></div> HIGH (500+)
             </div>
             <div className="flex items-center gap-2 text-[10px] font-bold">
                <div className="w-2 h-2 rounded-full bg-warning"></div> MEDIUM (200+)
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Heatmap;
