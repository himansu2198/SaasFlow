'use client';
import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

// Backend integration: Replace with Supabase query — select date, count(distinct user_id) as dau from analytics_events group by date order by date desc limit 14
const dauData = [
  { date: 'Apr 7', dau: 3180, sessions: 4820 },
  { date: 'Apr 8', dau: 3340, sessions: 5010 },
  { date: 'Apr 9', dau: 2980, sessions: 4490 },
  { date: 'Apr 10', dau: 3520, sessions: 5240 },
  { date: 'Apr 11', dau: 3270, sessions: 4920 },
  { date: 'Apr 12', dau: 2650, sessions: 3980 },
  { date: 'Apr 13', dau: 2440, sessions: 3670 },
  { date: 'Apr 14', dau: 3610, sessions: 5420 },
  { date: 'Apr 15', dau: 3750, sessions: 5630 },
  { date: 'Apr 16', dau: 3480, sessions: 5210 },
  { date: 'Apr 17', dau: 3690, sessions: 5540 },
  { date: 'Apr 18', dau: 3820, sessions: 5730 },
  { date: 'Apr 19', dau: 3560, sessions: 5350 },
  { date: 'Apr 20', dau: 3412, sessions: 5120 },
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
  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-card p-3 text-xs">
      <p className="font-semibold text-slate-700 mb-1.5">{label}</p>
      {payload.map((p, i) => (
        <div key={`tt-dau-${i + 1}`} className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
            <span className="text-slate-500 capitalize">{p.name === 'dau' ? 'Active Users' : 'Sessions'}</span>
          </div>
          <span className="font-mono font-medium text-slate-800">{p.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}

export default function PlatformDauChart() {
  return (
    <div className="bg-white rounded-card border border-slate-200 shadow-card p-5 h-full">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">Platform Daily Active Users</h3>
          <p className="text-xs text-slate-400 mt-0.5">DAU vs total sessions — last 14 days</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400">Today</p>
          <p className="text-lg font-bold text-slate-900 tabular-nums">3,412</p>
        </div>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-primary-600" />
          <span className="text-xs text-slate-500">Daily Active Users</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-cyan-400" />
          <span className="text-xs text-slate-500">Total Sessions</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={dauData} margin={{ top: 4, right: 4, bottom: 0, left: -10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: '#94A3B8' }}
            tickLine={false}
            axisLine={false}
            interval={1}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#94A3B8' }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={3500} stroke="#E2E8F0" strokeDasharray="4 4" label={{ value: 'Target 3.5k', position: 'right', fontSize: 10, fill: '#94A3B8' }} />
          <Line
            type="monotone"
            dataKey="sessions"
            stroke="#06B6D4"
            strokeWidth={1.5}
            dot={false}
            activeDot={{ r: 4, fill: '#06B6D4', strokeWidth: 2, stroke: '#fff' }}
          />
          <Line
            type="monotone"
            dataKey="dau"
            stroke="#4F46E5"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, fill: '#4F46E5', strokeWidth: 2, stroke: '#fff' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}