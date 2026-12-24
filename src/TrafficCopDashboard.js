import React from 'react';
import { useNavigate } from 'react-router-dom';
// import './TrafficCopDashboard.css';
import policeLogo from './images/virtusa logo.png';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import SosService from './services/sosService';
import AIChatbot from './AIChatbot';
import { authService } from './services/authService';

function TrafficCopDashboard() {
  const navigate = useNavigate();
  const userData = authService.getUserData();
  const copId = userData?.id || '';

  const handleOptionClick = (option) => {
    if (option === 'violation') {
      navigate('/register-traffic-violation');
      return;
    } else if (option === 'emergency') {
      navigate('/register-emergency');
      return;
    } else if (option === 'report-generator') {
      navigate('/report-generator');
      return;
    } else if (option === 'violation-explainer') {
      navigate('/violation-explainer');
      return;
    }
  };

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen font-sans overflow-x-hidden relative bg-gradient-to-br from-[#0a0a0a] via-[#1a1a2e] to-[#533483]">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-xl px-10 py-5 border-b border-white/10 flex justify-between items-center sticky top-0 z-[100] shadow-lg">
        <div className="flex items-center gap-6">
          <div className="flex items-center justify-center relative w-[60px] h-[60px]">
            {/* Stronger radial gradient glow */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-full h-full rounded-full" style={{background: 'radial-gradient(circle, rgba(0,212,255,0.5) 0%, transparent 70%)'}}></div>
            </div>
            {/* Pulsing border */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[52px] h-[52px] border-2 border-[#00d4ff] rounded-full animate-pulse"></div>
            </div>
            <img src={policeLogo} alt="Virtusa Logo" className="h-[40px] w-auto object-contain relative z-10 drop-shadow-[0_0_10px_rgba(0,212,255,0.5)]" />
          </div>
          <div className="text-left">
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-[#00d4ff] to-[#ff6b6b] bg-clip-text text-transparent">Traffic Cop Dashboard</h1>
            <p className="text-white/70 text-xs mt-1">Officer Portal - Traffix System</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3 bg-white/10 px-5 py-2 rounded-full border border-white/20">
            <span className="text-2xl">👮</span>
            <div className="flex flex-col">
              <span className="text-white font-semibold text-sm">Officer</span>
              <span className="text-white/70 text-xs">ID: {copId}</span>
            </div>
          </div>
          {/* SOS Button */}
          <button
            className="flex items-center gap-2 px-6 py-2 rounded-full font-bold bg-gradient-to-r from-[#ff3b3b] to-[#b31217] shadow-lg focus:outline-none border-none outline-none hover:shadow-[0_0_24px_4px_#ff3b3b99] text-white cursor-pointer transition-all relative overflow-hidden nav-item"
            style={{ boxShadow: '0 0 16px 2px #ff3b3b88, 0 0 24px 4px #b3121788' }}
            onClick={() => {
              if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                  (position) => {
                    const location = `${position.coords.latitude}, ${position.coords.longitude}`;
                    // Save to localStorage
                    let sosLocations = [];
                    try {
                      sosLocations = JSON.parse(localStorage.getItem('sos_locations')) || [];
                    } catch {
                      sosLocations = [];
                    }
                    sosLocations.push(location);
                    localStorage.setItem('sos_locations', JSON.stringify(sosLocations));
                    // Increment SOS count
                    const newCount = SosService.incrementSosCount();
                    toast.success(`🚨 SOS Alert Sent! Location: ${location} (Total: ${newCount})`, {
                      position: "top-right",
                      autoClose: 5000,
                      hideProgressBar: false,
                      closeOnClick: true,
                      pauseOnHover: true,
                      draggable: true,
                      style: {
                        background: 'linear-gradient(135deg, #ff3b3b, #b31217)',
                        color: 'white',
                        fontWeight: 'bold'
                      }
                    });
                  },
                  (error) => {
                    toast.error('Unable to fetch GPS location for SOS!', {
                      position: "top-right",
                      autoClose: 5000,
                      style: {
                        background: 'linear-gradient(135deg, #ff3b3b, #b31217)',
                        color: 'white',
                        fontWeight: 'bold'
                      }
                    });
                  }
                );
              } else {
                toast.error('Geolocation is not supported by this browser.', {
                  position: "top-right",
                  autoClose: 5000,
                  style: {
                    background: 'linear-gradient(135deg, #ff3b3b, #b31217)',
                    color: 'white',
                    fontWeight: 'bold'
                  }
                });
              }
            }}
            title="Send SOS Alert"
          >
            <span className="text-xl">🚨</span>
            <span className="font-extrabold tracking-widest text-lg">SOS</span>
          </button>
          <button
            className="bg-gradient-to-r from-[#ff6b6b] to-[#ee5a24] text-white border-none px-6 py-2 rounded-full cursor-pointer transition-all font-bold text-base ml-6 shadow-lg hover:from-[#ff5252] hover:to-[#d63031] hover:-translate-y-0.5"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full flex flex-col items-center justify-center mt-10">
        <div className="mb-8 text-center">
          <h2 className="text-4xl font-extrabold mb-2 bg-gradient-to-r from-[#00d4ff] to-[#ff6b6b] bg-clip-text text-transparent drop-shadow-lg">Select Action</h2>
          <p className="text-white/80 text-lg">Choose what you want to register today</p>
        </div>
        
        {/* Main Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-5xl mb-12">
          {/* Register Traffic Violation Card */}
          <div className="bg-white/10 rounded-[20px] p-4 flex items-center shadow-2xl border border-white/10 hover:border-[#00d4ff] group hover:-translate-y-2 hover:scale-105 w-full min-h-[120px] max-w-lg mx-auto transition-all text-white cursor-pointer px-4 py-2 rounded-full relative overflow-hidden nav-item" onClick={() => handleOptionClick('violation')}>
            <div className="flex-shrink-0 mr-6 flex items-center h-full">
              <span className="text-[3.5rem] block">🚗</span>
            </div>
            <div className="flex-1 flex flex-col justify-center">
              <h3 className="text-2xl font-extrabold text-white mb-1">Register Traffic Violation</h3>
              <p className="text-white/80 text-base mb-4">Report traffic violations, speeding, parking violations, and other traffic offenses</p>
              <div className="flex flex-wrap gap-3 mb-2">
                <span className="flex items-center gap-1 text-[#ff6b6b] font-semibold bg-[#3a2323]/60 px-4 py-1 rounded-full text-sm"><span>📄</span>Document violations</span>
              </div>
              <div className="flex flex-wrap gap-3">
                <span className="flex items-center gap-1 text-[#4ecdc4] font-semibold bg-[#232f3a]/60 px-4 py-1 rounded-full text-sm"><span>📷</span>Photo evidence</span>
                <span className="flex items-center gap-1 text-[#00d4ff] font-semibold bg-[#232f3a]/60 px-4 py-1 rounded-full text-sm"><span>📍</span>GPS location</span>
              </div>
            </div>
            <div className="ml-8 text-2xl text-white/40 group-hover:text-[#00d4ff] transition-colors flex items-center h-full">→</div>
          </div>
          
          {/* Register Emergency Card */}
          <div className="bg-white/10 rounded-[20px] p-4 flex items-center shadow-2xl border border-white/10 hover:border-[#ff6b6b] group hover:-translate-y-2 hover:scale-105 w-full min-h-[120px] max-w-lg mx-auto transition-all text-white cursor-pointer px-4 py-2 rounded-full relative overflow-hidden nav-item" onClick={() => handleOptionClick('emergency')}>
            <div className="flex-shrink-0 mr-6 flex items-center h-full">
              <span className="text-[3.5rem] block">🚨</span>
            </div>
            <div className="flex-1 flex flex-col justify-center">
              <h3 className="text-2xl font-extrabold text-white mb-1">Register Emergency</h3>
              <p className="text-white/80 text-base mb-4">Report accidents, medical emergencies, road hazards, and urgent situations</p>
              <div className="flex flex-wrap gap-3 mb-2">
                <span className="flex items-center gap-1 text-[#ff6b6b] font-semibold bg-[#3a2323]/60 px-4 py-1 rounded-full text-sm"><span>🚑</span>Emergency response</span>
              </div>
              <div className="flex flex-wrap gap-3">
                <span className="flex items-center gap-1 text-[#4ecdc4] font-semibold bg-[#232f3a]/60 px-4 py-1 rounded-full text-sm"><span>🏥</span>Medical assistance</span>
                <span className="flex items-center gap-1 text-[#ffb347] font-semibold bg-[#232f3a]/60 px-4 py-1 rounded-full text-sm"><span>⚡</span>Priority dispatch</span>
              </div>
            </div>
            <div className="ml-8 text-2xl text-white/40 group-hover:text-[#ff6b6b] transition-colors flex items-center h-full">→</div>
          </div>
        </div>

        {/* AI Features Section */}
        <div className="mb-8 text-center">
          <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">🤖 AI-Powered Features</h3>
          <p className="text-white/80 text-base">Enhanced tools with artificial intelligence assistance</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl mb-12">
          {/* AI Report Generator Card */}
          <div className="bg-gradient-to-br from-[#667eea]/20 to-[#764ba2]/20 rounded-3xl p-8 flex items-center shadow-2xl transition-all relative overflow-hidden border border-[#667eea]/30 hover:border-[#667eea] group cursor-pointer hover:-translate-y-2 hover:scale-105 text-white" onClick={() => handleOptionClick('report-generator')}>
            <div className="flex-shrink-0 mr-6">
              <span className="text-[3rem] block">📋</span>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">AI Report Generator</h3>
              <p className="text-white/80 text-sm mb-3">Generate comprehensive traffic incident reports with AI assistance</p>
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="flex items-center gap-1 text-[#667eea] font-semibold bg-[#667eea]/20 px-2 py-1 rounded-full text-xs"><span>🤖</span>AI-powered</span>
                <span className="flex items-center gap-1 text-[#4ecdc4] font-semibold bg-[#4ecdc4]/20 px-2 py-1 rounded-full text-xs"><span>📊</span>Detailed reports</span>
                <span className="flex items-center gap-1 text-[#ffb347] font-semibold bg-[#ffb347]/20 px-2 py-1 rounded-full text-xs"><span>💡</span>Smart insights</span>
              </div>
            </div>
            <div className="ml-4 text-2xl text-white/40 group-hover:text-[#667eea] transition-colors">→</div>
          </div>

          {/* Violation Explainer Card */}
          <div className="bg-gradient-to-br from-[#ef4444]/20 to-[#dc2626]/20 rounded-3xl p-8 flex items-center shadow-2xl transition-all relative overflow-hidden border border-[#ef4444]/30 hover:border-[#ef4444] group cursor-pointer hover:-translate-y-2 hover:scale-105 text-white" onClick={() => handleOptionClick('violation-explainer')}>
            <div className="flex-shrink-0 mr-6">
              <span className="text-[3rem] block">🚨</span>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">Violation Explainer</h3>
              <p className="text-white/80 text-sm mb-3">Get detailed explanations of traffic violations and consequences</p>
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="flex items-center gap-1 text-[#ef4444] font-semibold bg-[#ef4444]/20 px-2 py-1 rounded-full text-xs"><span>📚</span>Educational</span>
                <span className="flex items-center gap-1 text-[#10b981] font-semibold bg-[#10b981]/20 px-2 py-1 rounded-full text-xs"><span>🛡️</span>Prevention tips</span>
                <span className="flex items-center gap-1 text-[#f59e0b] font-semibold bg-[#f59e0b]/20 px-2 py-1 rounded-full text-xs"><span>⚖️</span>Legal info</span>
              </div>
            </div>
            <div className="ml-4 text-2xl text-white/40 group-hover:text-[#ef4444] transition-colors">→</div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full max-w-4xl mt-4">
          <div className="bg-white/10 rounded-2xl p-8 flex flex-col items-center shadow-lg border border-white/10">
            <div className="text-[2.5rem] mb-2">📊</div>
            <div className="text-white/80 text-lg font-semibold mb-1">Today's Violations</div>
            <span className="text-[#00d4ff] text-3xl font-extrabold">12</span>
          </div>
          <div className="bg-white/10 rounded-2xl p-8 flex flex-col items-center shadow-lg border border-white/10">
            <div className="text-[2.5rem] mb-2">🚨</div>
            <div className="text-white/80 text-lg font-semibold mb-1">Emergencies</div>
            <span className="text-[#ff6b6b] text-3xl font-extrabold">3</span>
          </div>
          <div className="bg-white/10 rounded-2xl p-8 flex flex-col items-center shadow-lg border border-white/10">
            <div className="text-[2.5rem] mb-2">⏰</div>
            <div className="text-white/80 text-lg font-semibold mb-1">Shift Time</div>
            <span className="bg-gradient-to-r from-[#00d4ff] via-[#ff6b6b] to-[#ffb347] bg-clip-text text-transparent text-3xl font-extrabold">6h 23m</span>
          </div>
        </div>
      </main>

      {/* AI Chatbot */}
      <AIChatbot />
      
      <ToastContainer />
    </div>
  );
}

export default TrafficCopDashboard; 