
import React, { useState } from 'react';
import { solveMathProblem } from '../services/geminiService';
import { AIResponse } from '../types';

export const AISolver: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const response = await solveMathProblem(input);
      setResult(response);
    } catch (err) {
      setError('Could not process this problem. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass p-6 rounded-[2.5rem] shadow-2xl border border-white/10 w-full min-h-[500px] flex flex-col">
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Math Problem Solver</h2>
        <p className="text-slate-400 text-sm">Type a complex word problem or ask for an explanation.</p>
      </div>

      <form onSubmit={handleSubmit} className="relative mb-8">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. Find the integral of x^2 from 0 to 5..."
          className="w-full h-32 bg-slate-900/50 rounded-2xl p-4 text-white placeholder:text-slate-600 border border-white/5 focus:border-cyan-500/50 outline-none transition-all resize-none"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="absolute bottom-3 right-3 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-700 text-white rounded-xl text-sm font-medium transition-colors shadow-lg flex items-center gap-2"
        >
          {loading ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          )}
          {loading ? 'Thinking...' : 'Solve'}
        </button>
      </form>

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl mb-4 text-sm">
          {error}
        </div>
      )}

      {result && (
        <div className="flex-1 overflow-y-auto pr-2 space-y-6 animate-in fade-in zoom-in-95 duration-300">
          <div>
            <h3 className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-2">Final Result</h3>
            <div className="text-3xl font-mono text-white p-4 bg-white/5 rounded-xl border border-white/5">
              {result.answer}
            </div>
          </div>

          <div>
            <h3 className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-3">Solution Steps</h3>
            <div className="space-y-3">
              {result.steps.map((step, idx) => (
                <div key={idx} className="flex gap-4 group">
                  <div className="flex-none w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs text-slate-400 group-hover:bg-cyan-900 group-hover:text-cyan-400 transition-colors">
                    {idx + 1}
                  </div>
                  <div className="text-slate-300 text-sm leading-relaxed">{step}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-cyan-950/20 rounded-2xl border border-cyan-500/10">
            <h3 className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-2">Concept Explanation</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {result.explanation}
            </p>
          </div>
        </div>
      )}

      {!result && !loading && !error && (
        <div className="flex-1 flex flex-col items-center justify-center text-slate-500 space-y-4">
          <svg className="w-12 h-12 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
          <p className="text-sm">Ready to help you with homework or complex math.</p>
        </div>
      )}
    </div>
  );
};
