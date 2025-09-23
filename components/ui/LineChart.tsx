'use client'

import { useEffect, useState } from 'react';
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

interface AssetData {
  date: string;
  cash: number;
  stocks: number;
  crypto: number;
}

interface LineChartProps {
  assetData?: AssetData[];
}

// Custom tooltip for showing asset values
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
      <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
        <p className="font-semibold text-gray-800 mb-2">{label}</p>
        {payload.map((entry, index: number) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.dataKey}: ₹{entry.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const LineChart = ({ assetData }: LineChartProps) => {
  const [isMounted, setIsMounted] = useState(false);

  // Sample data showing asset performance over time
  const defaultData: AssetData[] = [
    { date: 'Jan', cash: 50000, stocks: 30000, crypto: 10000 },
    { date: 'Feb', cash: 52000, stocks: 32000, crypto: 12000 },
    { date: 'Mar', cash: 48000, stocks: 35000, crypto: 15000 },
    { date: 'Apr', cash: 51000, stocks: 38000, crypto: 18000 },
    { date: 'May', cash: 53000, stocks: 42000, crypto: 22000 },
    { date: 'Jun', cash: 55000, stocks: 45000, crypto: 25000 },
    { date: 'Jul', cash: 57000, stocks: 48000, crypto: 28000 },
    { date: 'Aug', cash: 59000, stocks: 52000, crypto: 32000 },
    { date: 'Sep', cash: 61000, stocks: 55000, crypto: 35000 },
    { date: 'Oct', cash: 63000, stocks: 58000, crypto: 38000 },
    { date: 'Nov', cash: 65000, stocks: 62000, crypto: 42000 },
    { date: 'Dec', cash: 67000, stocks: 65000, crypto: 45000 },
  ];

  const chartData = assetData && assetData.length > 0 ? assetData : defaultData;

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
    <div className="w-10/11 h-full flex items-center min-h-[300px] bg-white">
      
      <ResponsiveContainer width="100%" height="85%">
        <RechartsLineChart
          data={chartData}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 20,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="date" 
            stroke="#666"
            fontSize={12}
          />
          <YAxis 
            stroke="#666"
            fontSize={12}
            tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          
          {/* Cash Line */}
          <Line
            type="monotone"
            dataKey="cash"
            stroke="#10b981"
            strokeWidth={3}
            dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: '#10b981', strokeWidth: 2 }}
            name="Cash"
          />
          
          {/* Stocks Line */}
          <Line
            type="monotone"
            dataKey="stocks"
            stroke="#3b82f6"
            strokeWidth={3}
            dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2 }}
            name="Stocks"
          />
          
          {/* Crypto Line */}
          <Line
            type="monotone"
            dataKey="crypto"
            stroke="#f59e0b"
            strokeWidth={3}
            dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: '#f59e0b', strokeWidth: 2 }}
            name="Crypto"
          />
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineChart;
