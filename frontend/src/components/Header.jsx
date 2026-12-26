import React from 'react';
import { Shield, Globe } from 'lucide-react';

const Header = ({ setLang, currentLang }) => {
    const languages = [
        { code: 'en', label: 'English' },
        { code: 'hi', label: 'Hindi' },
        { code: 'te', label: 'Telugu' }
    ];

    return (
        <header className="glass shadow-premium" style={{ padding: '0.75rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontWeight: 'bold' }}>
                <Shield size={24} />
                <span>CyberShield AI</span>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <Globe size={18} color="var(--text-muted)" />
                <select
                    value={currentLang}
                    onChange={(e) => setLang(e.target.value)}
                    style={{ border: 'none', background: 'transparent', fontSize: '0.85rem', color: 'var(--text-main)', cursor: 'pointer', outline: 'none' }}
                >
                    {languages.map(l => (
                        <option key={l.code} value={l.code}>{l.label}</option>
                    ))}
                </select>
            </div>
        </header>
    );
};

export default Header;
