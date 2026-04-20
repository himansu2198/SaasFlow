'use client';
import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { TrendingUp } from 'lucide-react';

// Mock: 30-day task completion data with realistic variance
const data = [
  { date: 'Mar 22', completed: 4, total: 6 },
  { date: 'Mar 23', completed: 7, total: 9 },
  { date: 'Mar 24', completed: 3, total: 7 },
  { date: 'Mar 25', completed: 9, total: 11 },
  { date: 'Mar 26', completed: 6, total: 8 },
  { date: 'Mar 27', completed: 2, total: 5 },
  { date: 'Mar 28', completed: 5, total: 7 },
  { date: 'Mar 29', completed: 8, total: 10 },
  { date: 'Mar 30', completed: 11, total: 13 },
  { date: 'Mar 31', completed: 6, total: 9 },
  { date: 'Apr 1', completed: 4, total: 8 },
  { date: 'Apr 2', completed: 9, total: 11 },
  { date: 'Apr 3', completed: 7, total: 9 },
  { date: 'Apr 4', completed: 12, total: 14 },
  { date: 'Apr 5', completed: 5, total: 8 },
  { date: 'Apr 6', completed: 3, total: 6 },
  { date: 'Apr 7', completed: 8, total: 10 },
  { date: 'Apr 8', completed: 10, total: 12 },
  { date: 'Apr 9', completed: 7, total: 9 },
  { date: 'Apr 10', completed: 13, total: 15 },
  { date: 'Apr 11', completed: 6, total: 10 },
  { date: 'Apr 12', completed: 4, total: 7 },
  { date: 'Apr 13', completed: 9, total: 11 },
  { date: 'Apr 14', completed: 11, total: 13 },
  { date: 'Apr 15', completed: 8, total: 10 },
  { date: 'Apr 16', completed: 5, total: 8 },
  { date: 'Apr 17', completed: 10, total: 12 },
  { date: 'Apr 18', completed: 7, total: 9 },
  { date: 'Apr 19', completed: 12, total: 14 },
  { date: 'Apr 20', completed: 9, total: 11 },
];

interface TooltipPayload {
  value: number;
  name: string;
  color: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const completed = payload.find((p) => p.name === 'completed')?.value ?? 0;
  const total = payload.find((p) => p.name === 'total')?.value ?? 0;
  const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-card p-3 text-xs">
      <p className="font-semibold text-slate-700 mb-1.5">{label}</p>
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-4">
          <span className="text-slate-500">Completed</span>
          <span className="font-mono font-medium text-primary-600">{completed}</span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-slate-500">Total tasks</span>
          <span className="font-mono font-medium text-slate-700">{total}</span>
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-1 mt-1">
          <span className="text-slate-500">Rate</span>
          <span className={`font-mono font-semibold ${rate >= 75 ? 'text-green-600' : rate >= 50 ? 'text-amber-600' : 'text-red-600'}`}>
            {rate}%
          </span>
        </div>
      </div>
    </div>
  );
}

export default function TaskCompletionChart() {
  return (
    <div className="bg-white rounded-card border border-slate-200 shadow-card p-5 h-full">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">Task Completion Trend</h3>
          <p className="text-xs text-slate-400 mt-0.5">Daily completed vs total tasks — last 30 days</p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-green-600 font-medium bg-green-50 border border-green-200 px-2.5 py-1 rounded-badge">
          <TrendingUp size={12} />
          +6.2%
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mb-4">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-primary-600" />
          <span className="text-xs text-slate-500">Completed</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-slate-200" />
          <span className="text-xs text-slate-500">Total assigned</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: '#94A3B8' }}
            tickLine={false}
            axisLine={false}
            interval={4}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#94A3B8' }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="total"
            stroke="#CBD5E1"
            strokeWidth={1.5}
            fill="url(#gradTotal)"
            name="total"
          />
          <Area
            type="monotone"
            dataKey="completed"
            stroke="#4F46E5"
            strokeWidth={2}
            fill="url(#gradCompleted)"
            name="completed"
            dot={false}
            activeDot={{ r: 4, fill: '#4F46E5', strokeWidth: 2, stroke: '#fff' }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}