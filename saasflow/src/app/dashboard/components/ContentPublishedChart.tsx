'use client';
import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

const weeklyData = [
  { week: 'Mar W3', articles: 3, drafts: 2 },
  { week: 'Mar W4', articles: 5, drafts: 4 },
  { week: 'Apr W1', articles: 4, drafts: 3 },
  { week: 'Apr W2', articles: 7, drafts: 5 },
  { week: 'Apr W3', articles: 6, drafts: 2 },
  { week: 'Apr W4', articles: 9, drafts: 6 },
];

interface TooltipPayload {
  value: number;
  name: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-card p-3 text-xs">
      <p className="font-semibold text-slate-700 mb-1.5">{label}</p>
      {payload.map((p, i) => (
        <div key={`tt-content-${i + 1}`} className="flex items-center justify-between gap-4">
          <span className="text-slate-500 capitalize">{p.name}</span>
          <span className="font-mono font-medium text-slate-800">{p.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function ContentPublishedChart() {
  return (
    <div className="bg-white rounded-card border border-slate-200 shadow-card p-5 h-full">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-slate-900">Content Velocity</h3>
        <p className="text-xs text-slate-400 mt-0.5">Published articles per week — last 6 weeks</p>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-sm bg-primary-600" />
          <span className="text-xs text-slate-500">Published</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-sm bg-slate-200" />
          <span className="text-xs text-slate-500">Drafts</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={weeklyData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }} barGap={3}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
          <XAxis
            dataKey="week"
            tick={{ fontSize: 11, fill: '#94A3B8' }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#94A3B8' }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F8FAFC' }} />
          <Bar dataKey="articles" fill="#4F46E5" radius={[4, 4, 0, 0]} maxBarSize={28} name="articles">
            {weeklyData.map((_, i) => (
              <Cell key={`cell-articles-${i + 1}`} fill={i === weeklyData.length - 1 ? '#4F46E5' : '#818CF8'} />
            ))}
          </Bar>
          <Bar dataKey="drafts" fill="#E2E8F0" radius={[4, 4, 0, 0]} maxBarSize={28} name="drafts" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}