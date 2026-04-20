import React from 'react';
import { ShieldCheck, RefreshCw } from 'lucide-react';

export default function AdminHeader() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center">
          <ShieldCheck size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Admin Panel</h1>
          <p className="text-sm text-slate-500 mt-0.5">Platform health · Last updated Apr 20, 2026 at 3:08 PM</p>
        </div>
      </div>
      <div className="flex items-center gap-2.5">
        <div className="flex items-center gap-1.5 bg-green-50 border border-green-200 text-green-700 text-xs font-medium px-3 py-1.5 rounded-badge">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          All systems operational
        </div>
        <button className="flex items-center gap-2 px-3.5 py-2 rounded-btn border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-50 active:scale-[0.98] transition-all duration-150">
          <RefreshCw size={14} />
          Refresh
        </button>
      </div>
    </div>
  );
}