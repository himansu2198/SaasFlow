import React from 'react';
import { Plus, Download } from 'lucide-react';

export default function DashboardHeader() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Good afternoon, Jamie</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Monday, April 20, 2026 · Your workspace is looking healthy
        </p>
      </div>
      <div className="flex items-center gap-2.5">
        <button className="flex items-center gap-2 px-3.5 py-2 rounded-btn border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-50 active:scale-[0.98] transition-all duration-150">
          <Download size={15} />
          Export
        </button>
        <button className="flex items-center gap-2 px-3.5 py-2 rounded-btn bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium active:scale-[0.98] transition-all duration-150">
          <Plus size={15} />
          New Task
        </button>
      </div>
    </div>
  );
}