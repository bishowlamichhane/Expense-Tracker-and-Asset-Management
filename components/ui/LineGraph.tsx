'use client'

import { useEffect, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

interface AssetData {
  name: string;
  value: number;
}

interface LineGraphProps {
  data: AssetData[];
}

const LineGraph = ({ data }: LineGraphProps) => {
  const [isMounted, setIsMounted] = useState(false);
    console.log(data)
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

  // Calculate percentages for each asset
  const totalValue = data.reduce((sum, asset) => sum + asset.value, 0);
  const chartData = data.map(asset => ({
    name: asset.name.charAt(0).toUpperCase() + asset.name.slice(1),
    value: asset.value,
    percentage: totalValue > 0 ? Number(((asset.value / totalValue) * 100).toFixed(1)) : 0,
    amount: asset.value
  }));

  // Create line chart data with multiple data points for better visualization
  const baseSeries = chartData.reduce((acc, asset) => {
    acc[asset.name] = asset.percentage as number;
    return acc;
  }, {} as Record<string, number>);

  const lineChartData = [
    { month: 'Jan', ...baseSeries },
    { month: 'Feb', ...baseSeries },
    { month: 'Mar', ...baseSeries },
    { month: 'Apr', ...baseSeries },
    { month: 'May', ...baseSeries },
    { month: 'Jun', ...baseSeries },
  ];

  const colors = {
    'Cash': '#10b981', // Green
    'Stocks': '#3b82f6', // Blue
    'Bonds': '#f59e0b', // Yellow
    'Real Estate': '#ef4444', // Red
    'Crypto': '#8b5cf6', // Purple
  };

  interface CustomTooltipProps {
    active?: boolean;
    payload?: Array<{
      dataKey: string;
      value: number;
      color: string;
    }>;
    label?: string;
  }

  const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-black/90 border border-yellow-400/30 rounded-lg p-3 shadow-lg">
          <p className="text-yellow-400 font-semibold mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-white text-sm">
              <span style={{ color: entry.color }}>●</span> {entry.dataKey}: {entry.value}%
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-full p-4">
      <div className="mb-4">
        <h3 className="text-white text-lg font-semibold mb-2">Asset Distribution</h3>
        <div className="flex flex-wrap gap-4">
          {chartData.map((asset, index) => (
            <div key={index} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: colors[asset.name as keyof typeof colors] || '#6b7280' }}
              ></div>
              <span className="text-gray-600 text-sm">
                {asset.name}: {asset.percentage}% (₹{asset.amount.toLocaleString()})
              </span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={lineChartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              dataKey="month" 
              stroke="#9ca3af"
              fontSize={12}
            />
            <YAxis 
              stroke="#9ca3af"
              fontSize={12}
              label={{ value: 'Percentage (%)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#9ca3af' } }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            {chartData.map((asset, index) => (
              <Line
                key={asset.name}
                type="monotone"
                dataKey={asset.name}
                stroke={colors[asset.name as keyof typeof colors] || '#6b7280'}
                strokeWidth={2}
                dot={{ fill: colors[asset.name as keyof typeof colors] || '#6b7280', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: colors[asset.name as keyof typeof colors] || '#6b7280', strokeWidth: 2 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default LineGraph;
