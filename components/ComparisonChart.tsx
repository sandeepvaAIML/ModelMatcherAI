import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
  Tooltip
} from 'recharts';
import { AIModel } from '../types';

interface ComparisonChartProps {
  models: AIModel[];
}

const ComparisonChart: React.FC<ComparisonChartProps> = ({ models }) => {
  // Prepare data for Radar Chart
  // We need to normalize data to be on a similar scale (0-100)
  const data = [
    { subject: 'Quality', fullMark: 100 },
    { subject: 'Speed', fullMark: 100 },
    { subject: 'Cost Efficiency', fullMark: 100 }, // Inverted cost
    { subject: 'Context', fullMark: 100 },
  ];

  // We only compare top 3 to keep chart clean
  const topModels = models.slice(0, 3);
  const colors = ['#2563eb', '#10b981', '#f59e0b'];

  const chartData = data.map((dim) => {
    const entry: any = { subject: dim.subject };
    topModels.forEach((model, index) => {
        let value = 0;
        if (dim.subject === 'Quality') value = model.qualityScore;
        if (dim.subject === 'Speed') value = model.speedScore;
        if (dim.subject === 'Cost Efficiency') {
             // Normalize price. Assume max combined price around $20 = 0 score. $0 = 100 score.
             const combinedPrice = model.inputPrice + model.outputPrice;
             value = Math.max(0, 100 - (combinedPrice * 4)); 
        }
        if (dim.subject === 'Context') {
            // Normalize context. 2M = 100.
            value = Math.min(100, (model.contextWindow / 1000000) * 50); 
            // Adjust curve for visibility
            if(value < 10) value = 10 + value; 
        }
        entry[`model_${index}`] = value;
    });
    return entry;
  });

  return (
    <div className="w-full h-[300px] bg-white rounded-xl border border-slate-200 p-4">
        <h3 className="text-sm font-bold text-slate-700 mb-4">Performance Comparison (Top 3)</h3>
        <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
            <PolarGrid stroke="#e2e8f0" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            {topModels.map((model, index) => (
                 <Radar
                    key={model.id}
                    name={model.name}
                    dataKey={`model_${index}`}
                    stroke={colors[index]}
                    fill={colors[index]}
                    fillOpacity={0.3}
                />
            ))}
            <Legend wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }}/>
            <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
        </RadarChart>
        </ResponsiveContainer>
    </div>
  );
};

export default ComparisonChart;