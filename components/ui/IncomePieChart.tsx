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
    { name: 'Salary', value: 0, color: '#ffffff' },
    { name: 'Freelance', value: 0, color: '#e5e7eb' },
    { name: 'Investments', value: 0, color: '#d1d5db' },
    { name: 'Other', value: 0, color: '#9ca3af' },
  ];

  console.log('IncomePieChart received data:', data);
  console.log('IncomePieChart data length:', data?.length);
  
  const chartData = data && data.length > 0 ? data : defaultData;
  console.log('IncomePieChart using chartData:', chartData);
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
              // @ts-ignore - Type compatibility issue with Recharts ImplicitLabelListType
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              label={((props: LabelProps) => {
                const { name, percent, cx, cy, midAngle, outerRadius } = props || {};
                const RADIAN = Math.PI / 180;
                const safeOuter = typeof outerRadius === 'number' ? outerRadius : 0;
                const safeCx = typeof cx === 'number' ? cx : typeof cx === 'string' ? parseFloat(cx) : 0;
                const safeCy = typeof cy === 'number' ? cy : typeof cy === 'string' ? parseFloat(cy) : 0;
                const safeMid = typeof midAngle === 'number' ? midAngle : 0;
                const radius = safeOuter + 30; // Increased distance from pie
                const x = safeCx + radius * Math.cos(-safeMid * RADIAN);
                const y = safeCy + radius * Math.sin(-safeMid * RADIAN);
                
                return (
                  <text 
                    x={x} 
                    y={y} 
                    fill="white" 
                    textAnchor={x > safeCx ? 'start' : 'end'} 
                    dominantBaseline="central"
                    fontSize="11"
                    fontWeight="600"
                    style={{ 
                      textShadow: '1px 1px 2px rgba(0,0,0,0.8)',
                      pointerEvents: 'none'
                    }}
                  >
                    {`${name ?? ''} ${typeof percent === 'number' ? (percent * 100).toFixed(0) : '0'}%`}
                  </text>
                );
              }) as unknown as React.ComponentType<Record<string, unknown>>}
              outerRadius={60}
              fill="#8884d8"
              dataKey="value"
              stroke="#ffffff"
              strokeWidth={1}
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
