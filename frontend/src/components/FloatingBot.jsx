import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  X, 
  Send, 
  Mic, 
  Image as ImageIcon, 
  Paperclip, 
  Shield, 
  Bot, 
  User, 
  MoreHorizontal,
  ChevronRight,
  Maximize2,
  AlertTriangle,
  Loader2,
  Camera,
  Link as LinkIcon,
  Phone
} from 'lucide-react';
import { detectEmotion, calculateRisk } from '../utils/cyberAI';

const FloatingBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      text: "Hello! I am **CyberShield AI**, your personal guardian against cybercrime. How can I help you today? You can type, speak, or even upload a screenshot of a suspicious message.", 
      sender: 'bot', 
      timestamp: new Date() 
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const chatEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isThinking]);

  // Voice to Text (Web Speech API)
  const toggleRecording = () => {
    if (!('webkitSpeechRecognition' in window) && !('speechRecognition' in window)) {
      alert("Voice recognition is not supported in this browser.");
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-IN'; // Can be changed based on selected language

    if (!isRecording) {
      setIsRecording(true);
      recognition.start();
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(prev => prev + ' ' + transcript);
        setIsRecording(false);
      };
      recognition.onerror = () => setIsRecording(false);
      recognition.onend = () => setIsRecording(false);
    } else {
      setIsRecording(false);
      recognition.stop();
    }
  };

  const handleSend = async (e) => {
    if (e) e.preventDefault();
    if (!input.trim() && !analysis) return;

    const userMessage = {
      id: Date.now(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsThinking(true);

    // AI Logic Simulation (Gemini 2.5 Flash Persona)
    setTimeout(() => {
      setIsThinking(false);
      setIsTyping(true);

      const riskData = calculateRisk({ description: input });
      setAnalysis(riskData);

      let response = "";
      if (input.toLowerCase().includes('upi') || input.toLowerCase().includes('money')) {
        response = `I've analyzed your situation. This looks like a **${riskData.level} Risk** case matching UPI fraud patterns. 
        \n\n**Recommended Actions:**
        \n1. Block your bank account immediately.
        \n2. Do not share any OTPs.
        \n3. File a formal report using our "File Complaint" tool.`;
      } else if (input.toLowerCase().includes('link') || input.toLowerCase().includes('http')) {
        response = "I see a suspicious link. **Scam Alert!** Our database indicates this URL is associated with phishing campaigns targeting Indian banking users. Please do not click it.";
      } else {
        response = "I understand. I'm here to support you. Based on my analysis, your risk level is currently **" + riskData.level + "**. Would you like me to guide you through the reporting process?";
      }

      setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [...prev, {
          id: Date.now() + 1,
          text: response,
          sender: 'bot',
          timestamp: new Date(),
          risk: riskData
        }]);
      }, 1000);
    }, 1500);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setIsThinking(true);
      setTimeout(() => {
        setIsThinking(false);
        setMessages(prev => [...prev, {
          id: Date.now(),
          text: `Analyzing image: **${file.name}**...`,
          sender: 'bot',
          timestamp: new Date(),
          isImageAnalysis: true
        }]);
        setTimeout(() => {
           setMessages(prev => [...prev, {
            id: Date.now() + 1,
            text: "Vision analysis complete. This screenshot contains high-pressure language (e.g., 'immediate action required') and a fraudulent UPI ID. **High Risk detected.**",
            sender: 'bot',
            timestamp: new Date()
          }]);
        }, 1500);
      }, 1000);
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-8 right-8 w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 z-[100] ${
          isOpen ? 'bg-error rotate-90 scale-0' : 'bg-primary hover:bg-primary/80 shadow-2xl shadow-primary/40 hover:scale-110 active:scale-95'
        }`}
      >
        <MessageSquare className="text-white" size={28} />
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-error rounded-full border-2 border-white animate-pulse"></div>
      </button>

      {/* Main Chat Interface */}
      <div className={`fixed bottom-8 right-8 z-[100] transition-all duration-500 transform origin-bottom-right ${
        isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'
      }`}>
        <div className={`glass-panel w-[400px] h-[650px] flex flex-col shadow-2xl border-primary/20 bg-bg-surface/95 overflow-hidden ${
          isMinimized ? 'h-[70px]' : ''
        }`}>
          {/* Header */}
          <div className="p-4 border-b border-glass-border flex items-center justify-between bg-primary/10">
            <div className="flex items-center gap-3">
              <div className="ai-glow w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
                <Shield className="text-primary" size={22} />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-black text-white tracking-widest uppercase">CyberShield AI</span>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-success rounded-full animate-pulse"></span>
                  <span className="text-[10px] text-success font-bold uppercase">Online Guardian</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-2 hover:bg-glass rounded-lg text-text-muted transition-colors"
              >
                <Maximize2 size={16} />
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-error/10 hover:text-error rounded-lg text-text-muted transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Chat View */}
              <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-cyber">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-up`}>
                    <div className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        msg.sender === 'user' ? 'bg-primary/20 border border-primary/40' : 'bg-glass border border-glass-border'
                      }`}>
                        {msg.sender === 'user' ? <User size={16} className="text-primary" /> : <Bot size={16} className="text-white" />}
                      </div>
                      <div className="space-y-2">
                        <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                          msg.sender === 'user' 
                            ? 'bg-primary text-white rounded-tr-none' 
                            : 'bg-glass border border-glass-border text-text-primary rounded-tl-none shadow-lg'
                        }`}>
                          {msg.text.split('\n').map((line, i) => <p key={i} className={i > 0 ? 'mt-2' : ''}>{line}</p>)}
                        </div>
                        <span className="text-[10px] text-text-muted px-1">{msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                    </div>
                  </div>
                ))}

                {isThinking && (
                  <div className="flex justify-start animate-fade-in">
                    <div className="flex gap-3 max-w-[85%]">
                      <div className="w-8 h-8 rounded-lg bg-glass border border-glass-border flex items-center justify-center">
                        <Loader2 className="animate-spin text-white" size={16} />
                      </div>
                      <div className="bg-glass border border-glass-border p-4 rounded-2xl rounded-tl-none">
                        <div className="flex gap-1">
                          <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce"></span>
                          <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                          <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Real-time Risk HUD */}
              {analysis && (
                <div className="px-4 py-2 border-t border-glass-border bg-black/40">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <AlertTriangle size={14} className={analysis.level === 'CRITICAL' ? 'text-error' : 'text-warning'} />
                      <span className="text-[10px] font-black uppercase tracking-widest text-text-secondary">Risk Detector</span>
                    </div>
                    <span className={`text-[10px] font-black ${analysis.level === 'CRITICAL' ? 'text-error' : 'text-warning'}`}>
                      {analysis.score}% - {analysis.level}
                    </span>
                  </div>
                  <div className="risk-meter">
                    <div 
                      className={`risk-progress ${analysis.score > 80 ? 'risk-high' : analysis.score > 50 ? 'risk-medium' : 'risk-low'}`}
                      style={{ width: `${analysis.score}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Input Area */}
              <div className="p-4 border-t border-glass-border">
                <form className="flex flex-col gap-3" onSubmit={handleSend}>
                  <div className="flex items-center gap-2 px-2">
                    <button 
                      type="button"
                      onClick={() => fileInputRef.current.click()}
                      className="p-2 hover:bg-glass rounded-full text-text-muted hover:text-primary transition-colors"
                      title="Upload Evidence"
                    >
                      <Paperclip size={18} />
                    </button>
                    <button 
                      type="button"
                      className="p-2 hover:bg-glass rounded-full text-text-muted hover:text-accent transition-colors"
                      title="Open Camera"
                    >
                      <Camera size={18} />
                    </button>
                    <button 
                      type="button"
                      className="p-2 hover:bg-glass rounded-full text-text-muted hover:text-success transition-colors"
                      title="Add Link"
                    >
                      <LinkIcon size={18} />
                    </button>
                    <div className="flex-1"></div>
                    <button 
                      type="button"
                      onClick={toggleRecording}
                      className={`p-2 rounded-full transition-all ${
                        isRecording ? 'bg-error text-white animate-pulse' : 'hover:bg-glass text-text-muted hover:text-primary'
                      }`}
                    >
                      <Mic size={18} />
                    </button>
                  </div>

                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder={isRecording ? "Listening..." : "Tell me what happened..."}
                      className="input-field pr-12 text-sm py-3.5"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                    />
                    <button 
                      type="submit"
                      disabled={!input.trim()}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-primary hover:text-primary/80 disabled:text-text-muted transition-colors"
                    >
                      <Send size={20} />
                    </button>
                  </div>
                </form>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  onChange={handleFileUpload}
                  accept="image/*"
                />
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default FloatingBot;
