'use client'

import { useEffect, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface ExpenseData {
  name: string;
  expenses: number;
}

interface ExpenseBarChartProps {
  expenseData?: ExpenseData[];
}

// Custom tooltip for showing only expense value
interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
  }>;
}

const CustomTooltip = ({ active, payload }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="text-sm font-semibold text-grey-600">
        Rs.{payload[0].value.toLocaleString()}
      </div>
    );
  }
  return null;
};

const ExpenseBarChart = ({ expenseData }: ExpenseBarChartProps) => {
  const [isMounted, setIsMounted] = useState(false);

  const defaultData = [
    { name: 'Food', expenses: 5000 },
    { name: 'Rent', expenses: 15000 },
    { name: 'Utilities', expenses: 3000 },
    { name: 'Transport', expenses: 2000 },
    { name: 'Shopping', expenses: 4000 },
  ];

  const chartData =
    expenseData && expenseData.length > 0 ? expenseData : defaultData;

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
    <div className="w-full h-full min-h-[400px] shadow-xl shadow-blue-400/40 rounded-lg p-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip
            content={<CustomTooltip />}
            wrapperStyle={{
              background: "transparent",
              border: "none",
              boxShadow: "none",
            }}
          />
          <Bar
            dataKey="expenses"
            fill="#fff"
            stroke="#9CA3AF"
            strokeWidth={2}
            maxBarSize={40}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExpenseBarChart;
