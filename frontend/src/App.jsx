import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import ComplaintForm from './pages/ComplaintForm';
import AIAnalysis from './pages/AIAnalysis';
import FloatingBot from './components/FloatingBot';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-shell">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/file-complaint" element={<ComplaintForm />} />
            <Route path="/analysis" element={<AIAnalysis />} />
          </Routes>
        </main>
        <FloatingBot />
      </div>
    </Router>
  );
}

export default App;
