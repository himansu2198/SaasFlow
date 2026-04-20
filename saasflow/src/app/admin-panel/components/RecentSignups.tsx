import React from 'react';
import { UserPlus } from 'lucide-react';
import Badge from '@/components/ui/Badge';

interface Signup {
  id: string;
  name: string;
  email: string;
  plan: 'Free' | 'Pro' | 'Business';
  joinedAt: string;
  initials: string;
  avatarColor: string;
}

// Backend integration: Replace with Supabase query — select * from profiles order by created_at desc limit 8
const recentSignups: Signup[] = [
  { id: 'usr-signup-001', name: 'Priya Nair', email: 'priya@designhive.co', plan: 'Pro', joinedAt: '2 min ago', initials: 'PN', avatarColor: 'bg-violet-500' },
  { id: 'usr-signup-002', name: 'Carlos Mendez', email: 'c.mendez@techloop.io', plan: 'Free', joinedAt: '18 min ago', initials: 'CM', avatarColor: 'bg-cyan-500' },
  { id: 'usr-signup-003', name: 'Aisha Okonkwo', email: 'aisha@growthops.ng', plan: 'Business', joinedAt: '1 hr ago', initials: 'AO', avatarColor: 'bg-emerald-500' },
  { id: 'usr-signup-004', name: 'Tom Lindqvist', email: 'tom@studiolinq.se', plan: 'Pro', joinedAt: '2 hr ago', initials: 'TL', avatarColor: 'bg-amber-500' },
  { id: 'usr-signup-005', name: 'Yuki Tanaka', email: 'y.tanaka@keiretsu.jp', plan: 'Free', joinedAt: '3 hr ago', initials: 'YT', avatarColor: 'bg-pink-500' },
  { id: 'usr-signup-006', name: 'Nadia Petrov', email: 'nadia@softarc.ru', plan: 'Pro', joinedAt: '5 hr ago', initials: 'NP', avatarColor: 'bg-indigo-500' },
  { id: 'usr-signup-007', name: 'Ravi Shankar', email: 'ravi@buildlabs.in', plan: 'Business', joinedAt: 'Yesterday', initials: 'RS', avatarColor: 'bg-orange-500' },
  { id: 'usr-signup-008', name: 'Elena Vasquez', email: 'elena@creatiq.mx', plan: 'Free', joinedAt: 'Yesterday', initials: 'EV', avatarColor: 'bg-teal-500' },
];

const planVariant: Record<Signup['plan'], 'primary' | 'success' | 'info'> = {
  Free: 'info',
  Pro: 'primary',
  Business: 'success',
};

export default function RecentSignups() {
  return (
    <div className="bg-white rounded-card border border-slate-200 shadow-card h-full">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <UserPlus size={15} className="text-slate-400" />
          <h3 className="text-base font-semibold text-slate-900">Recent Signups</h3>
        </div>
        <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full font-mono">
          +284 this week
        </span>
      </div>
      <div className="divide-y divide-slate-50 overflow-y-auto max-h-[320px]">
        {recentSignups.map((user) => (
          <div key={user.id} className="flex items-center gap-3 px-5 py-3 hover:bg-slate-50/60 transition-colors">
            <div className={`w-8 h-8 rounded-full ${user.avatarColor} flex items-center justify-center text-white text-xs font-semibold flex-shrink-0`}>
              {user.initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-800 truncate">{user.name}</p>
              <p className="text-xs text-slate-400 truncate">{user.email}</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <Badge variant={planVariant[user.plan]}>{user.plan}</Badge>
              <span className="text-[10px] text-slate-400">{user.joinedAt}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="px-5 py-3 border-t border-slate-100">
        <button className="text-xs text-primary-600 font-medium hover:text-primary-700 transition-colors">
          View all users →
        </button>
      </div>
    </div>
  );
}