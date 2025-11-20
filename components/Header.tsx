import React from 'react';
import { Bot, Zap } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <Bot size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">ModelMatcher AI</h1>
            <p className="text-xs text-slate-500 font-medium">Powered by Gemini 2.5</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <a href="#" className="text-slate-600 hover:text-blue-600 text-sm font-medium transition-colors">About</a>
          <a href="#" className="text-slate-600 hover:text-blue-600 text-sm font-medium transition-colors">Models</a>
          <button className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors shadow-sm">
            <Zap size={16} />
            <span>Evaluate Now</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;