'use client';
import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  FolderOpen,
  FileText,
  Activity,
  HardDrive,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';

// Grid plan: 6 cards → grid-cols-4
// Row 1: hero (task completion) spans 2 cols + overdue alert (1 col) + active projects (1 col)
// Row 2: content published (1 col) + daily usage (1 col) + storage used (2 cols — fills row)

interface MetricCardData {
  id: string;
  label: string;
  value: string;
  subtext: string;
  icon: React.ReactNode;
  trend?: { direction: 'up' | 'down'; value: string; positive: boolean };
  alert?: boolean;
  hero?: boolean;
  span?: string;
  bgClass: string;
  iconBg: string;
  iconColor: string;
  progress?: number;
}

const metrics: MetricCardData[] = [
  {
    id: 'metric-task-completion',
    label: 'Task Completion Rate',
    value: '78.4%',
    subtext: '142 of 181 tasks completed this month',
    icon: <CheckCircle2 size={20} />,
    trend: { direction: 'up', value: '+6.2% vs last month', positive: true },
    hero: true,
    span: 'col-span-1 md:col-span-2',
    bgClass: 'bg-white',
    iconBg: 'bg-primary-50',
    iconColor: 'text-primary-600',
  },
  {
    id: 'metric-overdue',
    label: 'Overdue Tasks',
    value: '9',
    subtext: '3 are high priority — need attention',
    icon: <AlertTriangle size={20} />,
    trend: { direction: 'up', value: '+3 since yesterday', positive: false },
    alert: true,
    span: 'col-span-1',
    bgClass: 'bg-red-50 border-red-200',
    iconBg: 'bg-red-100',
    iconColor: 'text-red-600',
  },
  {
    id: 'metric-projects',
    label: 'Active Projects',
    value: '7',
    subtext: '2 due this week',
    icon: <FolderOpen size={20} />,
    trend: { direction: 'up', value: '+1 this week', positive: true },
    span: 'col-span-1',
    bgClass: 'bg-white',
    iconBg: 'bg-cyan-50',
    iconColor: 'text-cyan-600',
  },
  {
    id: 'metric-content',
    label: 'Content Published',
    value: '34',
    subtext: '8 drafts awaiting review',
    icon: <FileText size={20} />,
    trend: { direction: 'up', value: '+5 this week', positive: true },
    span: 'col-span-1',
    bgClass: 'bg-white',
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
  {
    id: 'metric-dau',
    label: 'Daily Active Sessions',
    value: '248',
    subtext: 'Avg 31 min per session',
    icon: <Activity size={20} />,
    trend: { direction: 'down', value: '-4.1% vs yesterday', positive: false },
    span: 'col-span-1',
    bgClass: 'bg-white',
    iconBg: 'bg-violet-50',
    iconColor: 'text-violet-600',
  },
  {
    id: 'metric-storage',
    label: 'Storage Used',
    value: '6.2 GB',
    subtext: 'of 10 GB plan limit',
    icon: <HardDrive size={20} />,
    progress: 62,
    span: 'col-span-1 md:col-span-2',
    bgClass: 'bg-white',
    iconBg: 'bg-amber-50',
    iconColor: 'text-amber-600',
  },
];

export default function MetricsBentoGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
      {metrics.map((m) => (
        <div
          key={m.id}
          className={`${m.span ?? 'col-span-1'} rounded-card border border-slate-200 p-5 shadow-card hover:shadow-card-hover transition-all duration-200 ${m.bgClass} ${m.alert ? 'border-red-200' : ''}`}
        >
          <div className="flex items-start justify-between mb-3">
            <p className={`text-[13px] font-medium tracking-wide ${m.alert ? 'text-red-700' : 'text-slate-500'}`}>
              {m.label}
            </p>
            <div className={`p-2 rounded-lg ${m.iconBg} ${m.iconColor}`}>
              {m.icon}
            </div>
          </div>

          <div className="flex items-end gap-3 mb-1.5">
            <span className={`text-3xl font-bold tabular-nums ${m.alert ? 'text-red-700' : 'text-slate-900'}`}>
              {m.value}
            </span>
          </div>

          <p className="text-xs text-slate-400 mb-2">{m.subtext}</p>

          {m.trend && (
            <div className={`flex items-center gap-1 text-xs font-medium ${m.trend.positive ? 'text-green-600' : 'text-red-600'}`}>
              {m.trend.direction === 'up' ? (
                <TrendingUp size={12} />
              ) : (
                <TrendingDown size={12} />
              )}
              {m.trend.value}
            </div>
          )}

          {m.progress !== undefined && (
            <div className="mt-2">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs text-slate-400">{m.progress}% used</span>
                <span className={`text-xs font-medium ${m.progress > 80 ? 'text-red-600' : m.progress > 60 ? 'text-amber-600' : 'text-green-600'}`}>
                  {m.progress > 80 ? 'Critical' : m.progress > 60 ? 'Moderate' : 'Healthy'}
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    m.progress > 80 ? 'bg-red-500' : m.progress > 60 ? 'bg-amber-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${m.progress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}