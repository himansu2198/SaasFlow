'use client';
import React from 'react';
import { Users, Activity, FileText, CheckSquare, Flag, TrendingUp, TrendingDown } from 'lucide-react';

// Grid plan: 5 cards → grid-cols-5 (single row, all equal at xl)
// At md: 3+2 (first row 3, second row 2 centered via col-span)

interface AdminMetric {
  id: string;
  label: string;
  value: string;
  subtext: string;
  icon: React.ReactNode;
  trend?: { direction: 'up' | 'down'; value: string; positive: boolean };
  alert?: boolean;
  bgClass: string;
  iconBg: string;
  iconColor: string;
}

const metrics: AdminMetric[] = [
  {
    id: 'admin-metric-users',
    label: 'Total Registered Users',
    value: '12,847',
    subtext: '+284 this week',
    icon: <Users size={20} />,
    trend: { direction: 'up', value: '+2.3% vs last week', positive: true },
    bgClass: 'bg-white',
    iconBg: 'bg-primary-50',
    iconColor: 'text-primary-600',
  },
  {
    id: 'admin-metric-dau',
    label: 'Daily Active Users',
    value: '3,412',
    subtext: '26.5% of total users',
    icon: <Activity size={20} />,
    trend: { direction: 'down', value: '-1.8% vs yesterday', positive: false },
    bgClass: 'bg-white',
    iconBg: 'bg-cyan-50',
    iconColor: 'text-cyan-600',
  },
  {
    id: 'admin-metric-content',
    label: 'Total Content Items',
    value: '48,291',
    subtext: '1,204 published today',
    icon: <FileText size={20} />,
    trend: { direction: 'up', value: '+4.7% this week', positive: true },
    bgClass: 'bg-white',
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
  {
    id: 'admin-metric-tasks',
    label: 'Total Tasks Tracked',
    value: '231,504',
    subtext: '8,741 active right now',
    icon: <CheckSquare size={20} />,
    trend: { direction: 'up', value: '+3.1% this month', positive: true },
    bgClass: 'bg-white',
    iconBg: 'bg-violet-50',
    iconColor: 'text-violet-600',
  },
  {
    id: 'admin-metric-flags',
    label: 'Flagged Content Items',
    value: '17',
    subtext: '4 require immediate review',
    icon: <Flag size={20} />,
    trend: { direction: 'up', value: '+5 since yesterday', positive: false },
    alert: true,
    bgClass: 'bg-red-50',
    iconBg: 'bg-red-100',
    iconColor: 'text-red-600',
  },
];

export default function AdminKpiGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-5 2xl:grid-cols-5 gap-4">
      {metrics.map((m) => (
        <div
          key={m.id}
          className={`rounded-card border p-5 shadow-card hover:shadow-card-hover transition-all duration-200 ${m.bgClass} ${m.alert ? 'border-red-200' : 'border-slate-200'}`}
        >
          <div className="flex items-start justify-between mb-3">
            <p className={`text-[12px] font-medium tracking-wide leading-tight ${m.alert ? 'text-red-700' : 'text-slate-500'}`}>
              {m.label}
            </p>
            <div className={`p-2 rounded-lg flex-shrink-0 ml-2 ${m.iconBg} ${m.iconColor}`}>
              {m.icon}
            </div>
          </div>
          <span className={`text-2xl font-bold tabular-nums block mb-1 ${m.alert ? 'text-red-700' : 'text-slate-900'}`}>
            {m.value}
          </span>
          <p className="text-xs text-slate-400 mb-2">{m.subtext}</p>
          {m.trend && (
            <div className={`flex items-center gap-1 text-xs font-medium ${m.trend.positive ? 'text-green-600' : 'text-red-600'}`}>
              {m.trend.direction === 'up' ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
              {m.trend.value}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}