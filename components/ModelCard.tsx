import React from 'react';
import { AIModel, ScoredModel } from '../types';
import { CheckCircle, Cpu, DollarSign, Gauge, Layers } from 'lucide-react';

interface ModelCardProps {
  model: AIModel | ScoredModel;
  isRecommended?: boolean;
  rank?: number;
}

const ModelCard: React.FC<ModelCardProps> = ({ model, isRecommended, rank }) => {
  const isScored = 'matchScore' in model;
  const matchScore = isScored ? (model as ScoredModel).matchScore : 0;

  return (
    <div className={`relative group rounded-xl border ${isRecommended ? 'border-blue-500 ring-1 ring-blue-500 shadow-lg bg-blue-50/50' : 'border-slate-200 bg-white hover:border-blue-300 hover:shadow-md'} transition-all duration-300 overflow-hidden`}>
      {isRecommended && (
        <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg z-10">
          Top Pick
        </div>
      )}
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-slate-100 text-slate-600 font-bold text-lg">
               {rank ? `#${rank}` : model.name.charAt(0)}
            </div>
            <div>
              <h3 className="font-bold text-slate-900">{model.name}</h3>
              <p className="text-xs text-slate-500">{model.provider}</p>
            </div>
          </div>
          {isScored && (
            <div className="text-right">
              <span className="block text-2xl font-bold text-blue-600">{Math.round(matchScore)}%</span>
              <span className="text-xs text-slate-400 uppercase tracking-wider">Match</span>
            </div>
          )}
        </div>

        <p className="text-sm text-slate-600 mb-4 min-h-[40px] line-clamp-2">
          {model.description}
        </p>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center gap-2 text-xs text-slate-600 bg-slate-50 p-2 rounded border border-slate-100">
            <DollarSign size={14} className="text-green-600" />
            <span>${model.inputPrice.toFixed(2)} / 1M in</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-600 bg-slate-50 p-2 rounded border border-slate-100">
            <Gauge size={14} className="text-purple-600" />
            <span>Speed: {model.speedScore}/100</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-600 bg-slate-50 p-2 rounded border border-slate-100">
            <Layers size={14} className="text-orange-600" />
            <span>{model.contextWindow.toLocaleString()} ctx</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-600 bg-slate-50 p-2 rounded border border-slate-100">
            <Cpu size={14} className="text-blue-600" />
            <span>Quality: {model.qualityScore}/100</span>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-3">
           <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">Strengths</p>
           <div className="flex flex-wrap gap-2">
             {model.strengths.slice(0, 3).map((strength, idx) => (
               <span key={idx} className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-slate-100 text-slate-700 text-[10px] font-medium">
                 <CheckCircle size={10} className="text-slate-400" />
                 {strength}
               </span>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default ModelCard;