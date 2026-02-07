
import React from 'react';
import { HistoryItem } from '../types';

interface SidebarProps {
  history: HistoryItem[];
  clearHistory: () => void;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ history, clearHistory, onClose }) => {
  return (
    <div className="h-full bg-slate-900/50 backdrop-blur-xl border-r border-white/5 flex flex-col p-6">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-lg font-semibold text-white">History</h2>
        <div className="flex items-center gap-2">
           <button 
            onClick={clearHistory}
            className="text-slate-500 hover:text-red-400 p-2 transition-colors"
            title="Clear History"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
          </button>
          <button onClick={onClose} className="lg:hidden text-slate-500 p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4">
        {history.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center opacity-30 text-slate-400">
            <svg className="w-12 h-12 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <p className="text-sm">No calculations yet</p>
          </div>
        ) : (
          history.map((item) => (
            <div 
              key={item.id} 
              className="p-4 rounded-2xl bg-slate-800/30 border border-white/5 hover:bg-slate-800/50 transition-all cursor-pointer group"
            >
              <div className="text-slate-500 font-mono text-xs mb-1 group-hover:text-slate-400 transition-colors">
                {item.expression} =
              </div>
              <div className="text-white font-mono text-xl">
                {item.result}
              </div>
              <div className="text-[10px] text-slate-600 mt-2 uppercase tracking-tighter">
                {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-6 pt-6 border-t border-white/5">
        <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 p-4 rounded-2xl border border-indigo-500/20">
          <p className="text-xs font-semibold text-indigo-300 uppercase tracking-widest mb-1">AI Pro Tip</p>
          <p className="text-xs text-slate-400 leading-relaxed">
            Switch to the AI Assistant tab to solve word problems or understand complex formulas step-by-step.
          </p>
        </div>
      </div>
    </div>
  );
};
