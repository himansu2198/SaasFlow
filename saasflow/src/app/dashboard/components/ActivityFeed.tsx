import React from 'react';
import { CheckCircle2, FileText, FolderPlus, AlertCircle, Edit3, UserPlus } from 'lucide-react';

interface ActivityItem {
  id: string;
  type: 'task_done' | 'content_published' | 'project_created' | 'task_overdue' | 'content_edited' | 'user_joined';
  message: string;
  detail: string;
  time: string;
  icon: React.ReactNode;
  iconBg: string;
}

const activities: ActivityItem[] = [
  {
    id: 'act-001',
    type: 'task_done',
    message: 'Task completed',
    detail: 'Optimize image compression in content pipeline',
    time: '12 min ago',
    icon: <CheckCircle2 size={14} />,
    iconBg: 'bg-green-100 text-green-600',
  },
  {
    id: 'act-002',
    type: 'content_published',
    message: 'Content published',
    detail: 'April newsletter sent to 2,840 subscribers',
    time: '1 hr ago',
    icon: <FileText size={14} />,
    iconBg: 'bg-primary-100 text-primary-600',
  },
  {
    id: 'act-003',
    type: 'task_overdue',
    message: 'Task overdue',
    detail: 'User interviews for feature prioritization — 3 days late',
    time: '2 hr ago',
    icon: <AlertCircle size={14} />,
    iconBg: 'bg-red-100 text-red-600',
  },
  {
    id: 'act-004',
    type: 'project_created',
    message: 'Project created',
    detail: 'Business Dev — Partnership Proposals',
    time: '5 hr ago',
    icon: <FolderPlus size={14} />,
    iconBg: 'bg-cyan-100 text-cyan-600',
  },
  {
    id: 'act-005',
    type: 'content_edited',
    message: 'Content updated',
    detail: 'Q2 Content Strategy — revision 4 saved',
    time: 'Yesterday',
    icon: <Edit3 size={14} />,
    iconBg: 'bg-amber-100 text-amber-600',
  },
  {
    id: 'act-006',
    type: 'task_done',
    message: 'Task completed',
    detail: 'Set up analytics event tracking pipeline',
    time: 'Yesterday',
    icon: <CheckCircle2 size={14} />,
    iconBg: 'bg-green-100 text-green-600',
  },
  {
    id: 'act-007',
    type: 'user_joined',
    message: 'Team member added',
    detail: 'Priya Nair joined Platform Core project',
    time: '2 days ago',
    icon: <UserPlus size={14} />,
    iconBg: 'bg-violet-100 text-violet-600',
  },
];

export default function ActivityFeed() {
  return (
    <div className="bg-white rounded-card border border-slate-200 shadow-card h-full">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <h3 className="text-base font-semibold text-slate-900">Recent Activity</h3>
        <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full font-mono">
          {activities.length}
        </span>
      </div>
      <div className="divide-y divide-slate-50 overflow-y-auto max-h-[480px]">
        {activities.map((item) => (
          <div key={item.id} className="flex items-start gap-3 px-5 py-3.5 hover:bg-slate-50/60 transition-colors">
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${item.iconBg}`}>
              {item.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-slate-700">{item.message}</p>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed line-clamp-2">{item.detail}</p>
            </div>
            <span className="text-[10px] text-slate-400 flex-shrink-0 mt-0.5 whitespace-nowrap">{item.time}</span>
          </div>
        ))}
      </div>
      <div className="px-5 py-3 border-t border-slate-100">
        <button className="text-xs text-primary-600 font-medium hover:text-primary-700 transition-colors">
          View all activity →
        </button>
      </div>
    </div>
  );
}