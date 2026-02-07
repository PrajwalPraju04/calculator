
import React, { useState, useEffect } from 'react';

interface CalculatorProps {
  onResult: (expression: string, result: string) => void;
}

export const Calculator: React.FC<CalculatorProps> = ({ onResult }) => {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [isResult, setIsResult] = useState(false);

  const handleNumber = (num: string) => {
    if (isResult) {
      setDisplay(num);
      setIsResult(false);
    } else {
      setDisplay(prev => prev === '0' ? num : prev + num);
    }
  };

  const handleOperator = (op: string) => {
    setIsResult(false);
    setExpression(prev => prev + display + ' ' + op + ' ');
    setDisplay('0');
  };

  const calculate = () => {
    try {
      const fullExpression = expression + display;
      // Note: In a production app, use a proper math parser. For this demo, simple eval is used with sanitization.
      const sanitized = fullExpression.replace(/[^-+/*0-9.]/g, '');
      const result = eval(sanitized);
      const resultStr = Number.isInteger(result) ? result.toString() : result.toFixed(6).replace(/\.?0+$/, "");
      
      onResult(fullExpression, resultStr);
      setDisplay(resultStr);
      setExpression('');
      setIsResult(true);
    } catch (e) {
      setDisplay('Error');
      setExpression('');
      setIsResult(true);
    }
  };

  const clear = () => {
    setDisplay('0');
    setExpression('');
    setIsResult(false);
  };

  const toggleSign = () => {
    setDisplay(prev => (parseFloat(prev) * -1).toString());
  };

  const percentage = () => {
    setDisplay(prev => (parseFloat(prev) / 100).toString());
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (/[0-9]/.test(e.key)) handleNumber(e.key);
      if (['+', '-', '*', '/'].includes(e.key)) handleOperator(e.key === '*' ? '×' : e.key);
      if (e.key === 'Enter' || e.key === '=') calculate();
      if (e.key === 'Escape') clear();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [display, expression]);

  return (
    <div className="glass p-6 rounded-[2.5rem] shadow-2xl border border-white/10 w-full">
      {/* Display Area */}
      <div className="mb-8 text-right px-4 h-32 flex flex-col justify-end">
        <div className="text-slate-400 font-mono text-sm mb-1 h-6 overflow-hidden whitespace-nowrap">
          {expression}
        </div>
        <div className="text-white font-mono text-5xl font-light tracking-tight overflow-hidden text-ellipsis">
          {display}
        </div>
      </div>

      {/* Button Grid */}
      <div className="calc-grid">
        {/* Row 1 */}
        <CalcButton onClick={clear} variant="action">AC</CalcButton>
        <CalcButton onClick={toggleSign} variant="action">+/-</CalcButton>
        <CalcButton onClick={percentage} variant="action">%</CalcButton>
        <CalcButton onClick={() => handleOperator('/')} variant="operator">÷</CalcButton>

        {/* Row 2 */}
        <CalcButton onClick={() => handleNumber('7')}>7</CalcButton>
        <CalcButton onClick={() => handleNumber('8')}>8</CalcButton>
        <CalcButton onClick={() => handleNumber('9')}>9</CalcButton>
        <CalcButton onClick={() => handleOperator('*')} variant="operator">×</CalcButton>

        {/* Row 3 */}
        <CalcButton onClick={() => handleNumber('4')}>4</CalcButton>
        <CalcButton onClick={() => handleNumber('5')}>5</CalcButton>
        <CalcButton onClick={() => handleNumber('6')}>6</CalcButton>
        <CalcButton onClick={() => handleOperator('-')} variant="operator">−</CalcButton>

        {/* Row 4 */}
        <CalcButton onClick={() => handleNumber('1')}>1</CalcButton>
        <CalcButton onClick={() => handleNumber('2')}>2</CalcButton>
        <CalcButton onClick={() => handleNumber('3')}>3</CalcButton>
        <CalcButton onClick={() => handleOperator('+')} variant="operator">+</CalcButton>

        {/* Row 5 */}
        <CalcButton onClick={() => handleNumber('0')} className="col-span-2">0</CalcButton>
        <CalcButton onClick={() => handleNumber('.')}>.</CalcButton>
        <CalcButton onClick={calculate} variant="equals">=</CalcButton>
      </div>
    </div>
  );
};

interface CalcButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: 'number' | 'operator' | 'action' | 'equals';
  className?: string;
}

const CalcButton: React.FC<CalcButtonProps> = ({ children, onClick, variant = 'number', className = '' }) => {
  const variants = {
    number: 'bg-slate-800/40 hover:bg-slate-700/60 text-white border-transparent',
    operator: 'bg-indigo-600/80 hover:bg-indigo-500 text-white border-transparent',
    action: 'bg-slate-700/50 hover:bg-slate-600/80 text-cyan-400 border-transparent',
    equals: 'bg-gradient-to-br from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white border-white/20'
  };

  return (
    <button
      onClick={onClick}
      className={`btn-press h-16 md:h-16 rounded-2xl text-xl font-medium transition-all duration-150 border flex items-center justify-center ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};
