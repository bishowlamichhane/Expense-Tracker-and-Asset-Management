// components/IncomePieChart.tsx
'use client'

import { useEffect, useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer
} from 'recharts';

interface IncomeData {
  name: string;
  value: number;
  color: string;
}

interface LabelProps {
  name?: string;
  percent?: number;
  cx?: string | number;
  cy?: string | number;
  midAngle?: number;
  outerRadius?: number;
  [key: string]: unknown;
}

interface IncomePieChartProps {
  data?: IncomeData[];
  result?: string;
  isSummarizing?: boolean;
}

const IncomePieChart = ({ data, result, isSummarizing }: IncomePieChartProps) => {
  const [isMounted, setIsMounted] = useState(false);
  
  // Default data if no data is provided
  const defaultData = [
    { name: 'No Data', value: 1, color: '#9ca3af' },
  ];

  const chartData = data && data.length > 0 ? data : defaultData;
  
  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-gray-500">Loading chart...</div>
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-[400px] shadow-xl shadow-yellow-400/40 rounded-lg p-4 bg-gradient-to-b from-black from-0% via-black via-70% to-yellow-600/40 to-95% flex flex-col border border-yellow-400">
      {/* Pie Chart Section - 40% */}
      <div className="flex-[0.4] flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent, cx, cy, midAngle, innerRadius, outerRadius }: any) => {
                const RADIAN = Math.PI / 180;
                const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
                const x = cx + radius * Math.cos(-midAngle * RADIAN);
                const y = cy + radius * Math.sin(-midAngle * RADIAN);

                return (
                  <text 
                    x={x} 
                    y={y} 
                    fill="white" 
                    textAnchor={x > cx ? 'start' : 'end'} 
                    dominantBaseline="central"
                    fontSize="10"
                    fontWeight="500"
                    style={{ 
                      textShadow: '1px 1px 2px rgba(0,0,0,0.8)',
                      pointerEvents: 'none'
                    }}
                  >
                    {`${name} ${(percent * 100).toFixed(0)}%`}
                  </text>
                );
              }}
              outerRadius={80}
              innerRadius={40}
              fill="#8884d8"
              dataKey="value"
              stroke="#ffffff"
              strokeWidth={2}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      
      {/* Summary Section - 60% */}
      <div className="flex-[0.6] pt-4 border-t border-yellow-400/30">
        <h3 className="text-yellow-400 text-lg font-semibold mb-2">Income Summary</h3>
        {isSummarizing ? (
          <div className="flex items-center gap-2">
            <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white"></div>
            <p className="text-gray-300 text-sm">Summarizing...</p>
          </div>
        ) : (
          <p className="text-gray-300 text-sm mb-3 px-8">
            {result || "Total: ₹46,000 | Salary dominates at 76%, freelance 17%, others 7%."}
          </p>
        )}
      </div>
    </div>
  );
};

export default IncomePieChart;
