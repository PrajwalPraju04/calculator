
import React, { useState, useEffect, useCallback } from 'react';
import { Calculator } from './components/Calculator';
import { Sidebar } from './components/Sidebar';
import { AISolver } from './components/AISolver';
import { HistoryItem } from './types';

const App: React.FC = () => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [activeTab, setActiveTab] = useState<'calc' | 'ai'>('calc');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const addToHistory = useCallback((expression: string, result: string) => {
    const newItem: HistoryItem = {
      id: Math.random().toString(36).substr(2, 9),
      expression,
      result,
      timestamp: Date.now()
    };
    setHistory(prev => [newItem, ...prev].slice(0, 50));
  }, []);

  const clearHistory = () => setHistory([]);

  return (
    <div className="flex h-screen bg-[#0f172a] text-slate-100 selection:bg-cyan-500/30">
      {/* Sidebar for History (Desktop) */}
      <aside className={`fixed lg:relative z-40 h-full transition-all duration-300 ${isSidebarOpen ? 'w-80' : 'w-0 lg:w-80'} overflow-hidden`}>
        <Sidebar 
          history={history} 
          clearHistory={clearHistory} 
          onClose={() => setIsSidebarOpen(false)}
        />
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 lg:p-8 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full"></div>

        {/* Top Navigation / Mobile Header */}
        <header className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between z-30">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-800/50 hover:bg-slate-700 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>
            </button>
            <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">OmniCalc AI</h1>
          </div>
          
          <nav className="flex bg-slate-800/50 p-1 rounded-2xl backdrop-blur-md border border-white/5">
            <button 
              onClick={() => setActiveTab('calc')}
              className={`px-4 py-2 rounded-xl transition-all duration-200 text-sm font-medium ${activeTab === 'calc' ? 'bg-slate-700 shadow-lg text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Calculator
            </button>
            <button 
              onClick={() => setActiveTab('ai')}
              className={`px-4 py-2 rounded-xl transition-all duration-200 text-sm font-medium ${activeTab === 'ai' ? 'bg-slate-700 shadow-lg text-white' : 'text-slate-400 hover:text-white'}`}
            >
              AI Assistant
            </button>
          </nav>

          <div className="hidden lg:block w-24"></div>
        </header>

        {/* Dynamic Content */}
        <div className="w-full max-w-lg mt-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          {activeTab === 'calc' ? (
            <Calculator onResult={addToHistory} />
          ) : (
            <AISolver />
          )}
        </div>
      </main>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-30"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
