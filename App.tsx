import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ModelCard from './components/ModelCard';
import ComparisonChart from './components/ComparisonChart';
import { AI_MODELS } from './constants';
import { AIModel, ScoredModel, UserPreferences, RecommendationResult } from './types';
import { calculateHeuristicScores, getRecommendationFromGemini } from './services/geminiService';
import { Search, Sliders, Sparkles, AlertCircle, Info } from 'lucide-react';

const App: React.FC = () => {
  const [preferences, setPreferences] = useState<UserPreferences>({
    useCase: '',
    importanceCost: 50,
    importanceQuality: 80,
    importanceSpeed: 50,
    importanceContext: 30,
  });

  const [scoredModels, setScoredModels] = useState<ScoredModel[]>([]);
  const [geminiResult, setGeminiResult] = useState<RecommendationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Calculate scores initially
  useEffect(() => {
    const initialScored = calculateHeuristicScores(preferences, AI_MODELS);
    setScoredModels(initialScored);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSliderChange = (key: keyof UserPreferences, value: number) => {
    const newPrefs = { ...preferences, [key]: value };
    setPreferences(newPrefs);
    // Update local scoring immediately for responsive feel
    setScoredModels(calculateHeuristicScores(newPrefs, AI_MODELS));
  };

  const handleAnalyze = async () => {
    if (!preferences.useCase.trim()) {
      setError("Please describe your use case first.");
      return;
    }
    setError(null);
    setIsLoading(true);
    setGeminiResult(null);

    try {
      // Run Gemini Analysis
      const result = await getRecommendationFromGemini(preferences);
      setGeminiResult(result);

      // Re-sort local models if Gemini recommends something different than the top heuristic
      // We prioritize showing the Gemini Recommendation at the top
      const recommendedId = result.recommendedModelId;
      const currentModels = calculateHeuristicScores(preferences, AI_MODELS);
      
      const recommendedModel = currentModels.find(m => m.id === recommendedId);
      const others = currentModels.filter(m => m.id !== recommendedId);
      
      if (recommendedModel) {
        setScoredModels([recommendedModel, ...others]);
      } else {
        setScoredModels(currentModels);
      }

    } catch (err) {
      setError("Failed to get AI analysis. Showing heuristic match only.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Inputs */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm sticky top-24">
              <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Search size={20} className="text-blue-600"/>
                Define Your Goal
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    What are you building?
                  </label>
                  <textarea
                    className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm min-h-[120px] transition-all resize-none"
                    placeholder="e.g., I need to summarize 100-page legal PDFs and extract specific clauses accurately..."
                    value={preferences.useCase}
                    onChange={(e) => setPreferences({...preferences, useCase: e.target.value})}
                  />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                    <Sliders size={16} /> Priorities
                  </h3>
                  
                  <div className="space-y-4">
                    <PrioritySlider 
                      label="Quality & Intelligence"
                      value={preferences.importanceQuality}
                      onChange={(v) => handleSliderChange('importanceQuality', v)}
                    />
                    <PrioritySlider 
                      label="Low Cost"
                      value={preferences.importanceCost}
                      onChange={(v) => handleSliderChange('importanceCost', v)}
                    />
                    <PrioritySlider 
                      label="Speed / Latency"
                      value={preferences.importanceSpeed}
                      onChange={(v) => handleSliderChange('importanceSpeed', v)}
                    />
                    <PrioritySlider 
                      label="Context Window Size"
                      value={preferences.importanceContext}
                      onChange={(v) => handleSliderChange('importanceContext', v)}
                    />
                  </div>
                </div>

                {error && (
                  <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg flex items-center gap-2">
                    <AlertCircle size={16} />
                    {error}
                  </div>
                )}

                <button
                  onClick={handleAnalyze}
                  disabled={isLoading}
                  className={`w-full py-3 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all shadow-md ${isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg hover:scale-[1.02]'}`}
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles size={18} />
                      Find Best Model
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* AI Recommendation Box */}
            {geminiResult && (
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg animate-fade-in">
                <div className="flex items-start gap-4">
                   <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                      <Sparkles className="text-yellow-300" size={24} />
                   </div>
                   <div className="flex-1">
                      <h3 className="text-lg font-bold mb-2">Gemini Recommendation</h3>
                      <p className="text-blue-100 text-sm leading-relaxed mb-4">
                        {geminiResult.explanation}
                      </p>
                      <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm border border-white/10">
                        <h4 className="text-xs font-bold text-blue-200 uppercase tracking-wider mb-1">Reasoning</h4>
                        <p className="text-sm text-white/90 italic">"{geminiResult.reasoning}"</p>
                      </div>
                   </div>
                </div>
              </div>
            )}

            {/* Stats Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ComparisonChart models={scoredModels} />
              
              {/* Quick Tips Box */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-center">
                 <h3 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                   <Info size={16} className="text-blue-500"/> Quick Insights
                 </h3>
                 <ul className="space-y-3 text-sm text-slate-600">
                   <li className="flex gap-2">
                     <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></span>
                     Price varies significantly; <b>Gemini Flash</b> is ~30x cheaper than GPT-4o.
                   </li>
                   <li className="flex gap-2">
                     <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 flex-shrink-0"></span>
                     For large docs, prioritize <b>Context Window</b> over Speed.
                   </li>
                   <li className="flex gap-2">
                     <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-1.5 flex-shrink-0"></span>
                     <b>Claude 3.5</b> is often preferred for complex coding tasks.
                   </li>
                   <li className="flex gap-2">
                     <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-1.5 flex-shrink-0"></span>
                     Open weights models like <b>Llama 3.1</b> offer privacy control.
                   </li>
                 </ul>
              </div>
            </div>

            {/* Ranked List */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-slate-900">Ranked Models</h2>
                <span className="text-sm text-slate-500">Based on your criteria</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {scoredModels.map((model, index) => (
                  <ModelCard 
                    key={model.id} 
                    model={model} 
                    rank={index + 1}
                    isRecommended={index === 0 && !!geminiResult && geminiResult.recommendedModelId === model.id}
                  />
                ))}
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

const PrioritySlider: React.FC<{label: string, value: number, onChange: (v: number) => void}> = ({label, value, onChange}) => {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1 text-slate-500 font-medium">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
      />
    </div>
  );
}

export default App;