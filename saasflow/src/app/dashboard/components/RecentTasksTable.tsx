'use client';
import React, { useState } from 'react';
import { toast } from 'sonner';
import {
  Search,
  Filter,
  MoreHorizontal,
  Edit2,
  Trash2,
  Eye,
  ChevronUp,
  ChevronDown,
  CheckSquare,
} from 'lucide-react';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';

type TaskStatus = 'Todo' | 'In Progress' | 'Review' | 'Done' | 'Overdue';
type TaskPriority = 'Low' | 'Medium' | 'High' | 'Critical';

interface Task {
  id: string;
  title: string;
  project: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee: string;
  dueDate: string;
  createdAt: string;
}

const statusVariant: Record<TaskStatus, 'neutral' | 'info' | 'warning' | 'success' | 'danger'> = {
  Todo: 'neutral',
  'In Progress': 'info',
  Review: 'warning',
  Done: 'success',
  Overdue: 'danger',
};

const priorityVariant: Record<TaskPriority, 'neutral' | 'info' | 'warning' | 'danger'> = {
  Low: 'neutral',
  Medium: 'info',
  High: 'warning',
  Critical: 'danger',
};

// Backend integration: Replace with Supabase query — select * from tasks where user_id = auth.uid() order by created_at desc limit 12
const MOCK_TASKS: Task[] = [
  { id: 'task-001', title: 'Redesign onboarding flow for new users', project: 'Product Revamp', status: 'In Progress', priority: 'High', assignee: 'Jamie Rivera', dueDate: 'Apr 22, 2026', createdAt: 'Apr 10' },
  { id: 'task-002', title: 'Write Q2 content strategy document', project: 'Marketing Hub', status: 'Review', priority: 'Medium', assignee: 'Jamie Rivera', dueDate: 'Apr 21, 2026', createdAt: 'Apr 12' },
  { id: 'task-003', title: 'Fix authentication bug on mobile Safari', project: 'Platform Core', status: 'Overdue', priority: 'Critical', assignee: 'Jamie Rivera', dueDate: 'Apr 18, 2026', createdAt: 'Apr 8' },
  { id: 'task-004', title: 'Publish April newsletter to subscriber list', project: 'Marketing Hub', status: 'Done', priority: 'Medium', assignee: 'Jamie Rivera', dueDate: 'Apr 19, 2026', createdAt: 'Apr 9' },
  { id: 'task-005', title: 'Set up analytics event tracking pipeline', project: 'Analytics', status: 'In Progress', priority: 'High', assignee: 'Jamie Rivera', dueDate: 'Apr 25, 2026', createdAt: 'Apr 14' },
  { id: 'task-006', title: 'Draft partnership proposal for Velotek', project: 'Business Dev', status: 'Todo', priority: 'Low', assignee: 'Jamie Rivera', dueDate: 'Apr 28, 2026', createdAt: 'Apr 15' },
  { id: 'task-007', title: 'Update API documentation for v2.1 release', project: 'Platform Core', status: 'Todo', priority: 'Medium', assignee: 'Jamie Rivera', dueDate: 'Apr 30, 2026', createdAt: 'Apr 16' },
  { id: 'task-008', title: 'Conduct user interviews for feature prioritization', project: 'Product Revamp', status: 'Overdue', priority: 'High', assignee: 'Jamie Rivera', dueDate: 'Apr 17, 2026', createdAt: 'Apr 5' },
  { id: 'task-009', title: 'Optimize image compression in content pipeline', project: 'Platform Core', status: 'Done', priority: 'Low', assignee: 'Jamie Rivera', dueDate: 'Apr 16, 2026', createdAt: 'Apr 3' },
  { id: 'task-010', title: 'Create video tutorial for dashboard walkthrough', project: 'Marketing Hub', status: 'In Progress', priority: 'Medium', assignee: 'Jamie Rivera', dueDate: 'Apr 27, 2026', createdAt: 'Apr 17' },
  { id: 'task-011', title: 'Integrate Stripe billing for Pro plan upgrade', project: 'Business Dev', status: 'Review', priority: 'Critical', assignee: 'Jamie Rivera', dueDate: 'Apr 23, 2026', createdAt: 'Apr 11' },
  { id: 'task-012', title: 'Build CSV export for analytics reports', project: 'Analytics', status: 'Todo', priority: 'Low', assignee: 'Jamie Rivera', dueDate: 'May 2, 2026', createdAt: 'Apr 18' },
];

type SortField = 'title' | 'project' | 'status' | 'priority' | 'dueDate';
type SortDir = 'asc' | 'desc';

export default function RecentTasksTable() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'All'>('All');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [sortField, setSortField] = useState<SortField>('dueDate');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [tasks, setTasks] = useState(MOCK_TASKS);
  const [deleteModal, setDeleteModal] = useState<string | null>(null);
  const [openActionRow, setOpenActionRow] = useState<string | null>(null);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  const filtered = tasks
    .filter((t) => {
      const q = search.toLowerCase();
      const matchSearch = t.title.toLowerCase().includes(q) || t.project.toLowerCase().includes(q);
      const matchStatus = statusFilter === 'All' || t.status === statusFilter;
      return matchSearch && matchStatus;
    })
    .sort((a, b) => {
      const dir = sortDir === 'asc' ? 1 : -1;
      return a[sortField] > b[sortField] ? dir : -dir;
    });

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selected.size === filtered.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(filtered.map((t) => t.id)));
    }
  };

  const confirmDelete = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    setDeleteModal(null);
    toast.success('Task deleted successfully');
  };

  const bulkDelete = () => {
    setTasks((prev) => prev.filter((t) => !selected.has(t.id)));
    toast.success(`${selected.size} task${selected.size > 1 ? 's' : ''} deleted`);
    setSelected(new Set());
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ChevronUp size={12} className="text-slate-300" />;
    return sortDir === 'asc' ? (
      <ChevronUp size={12} className="text-primary-600" />
    ) : (
      <ChevronDown size={12} className="text-primary-600" />
    );
  };

  const statuses: (TaskStatus | 'All')[] = ['All', 'Todo', 'In Progress', 'Review', 'Done', 'Overdue'];

  return (
    <>
      <div className="bg-white rounded-card border border-slate-200 shadow-card">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-100">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex items-center gap-2 flex-1">
              <CheckSquare size={16} className="text-slate-400" />
              <h3 className="text-base font-semibold text-slate-900">Recent Tasks</h3>
              <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full font-mono">
                {filtered.length}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-8 pr-3 py-1.5 text-sm border border-slate-200 rounded-btn text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 w-44"
                />
              </div>
              <div className="relative">
                <Filter size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as TaskStatus | 'All')}
                  className="pl-7 pr-3 py-1.5 text-sm border border-slate-200 rounded-btn text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 bg-white appearance-none cursor-pointer"
                >
                  {statuses.map((s) => (
                    <option key={`filter-status-${s.toLowerCase().replace(/\s/g, '-')}`} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px]">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="w-10 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selected.size === filtered.length && filtered.length > 0}
                    onChange={toggleAll}
                    className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                  />
                </th>
                {[
                  { label: 'Task', field: 'title' as SortField },
                  { label: 'Project', field: 'project' as SortField },
                  { label: 'Status', field: 'status' as SortField },
                  { label: 'Priority', field: 'priority' as SortField },
                  { label: 'Due Date', field: 'dueDate' as SortField },
                ].map((col) => (
                  <th
                    key={`col-${col.field}`}
                    onClick={() => handleSort(col.field)}
                    className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-700 select-none"
                  >
                    <div className="flex items-center gap-1">
                      {col.label}
                      <SortIcon field={col.field} />
                    </div>
                  </th>
                ))}
                <th className="w-12 px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center">
                    <CheckSquare size={32} className="mx-auto text-slate-200 mb-2" />
                    <p className="text-sm font-medium text-slate-500">No tasks match your filters</p>
                    <p className="text-xs text-slate-400 mt-1">Try adjusting your search or status filter</p>
                  </td>
                </tr>
              ) : (
                filtered.map((task) => (
                  <tr
                    key={task.id}
                    className={`group hover:bg-slate-50/70 transition-colors ${
                      selected.has(task.id) ? 'bg-primary-50/30' : ''
                    }`}
                  >
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selected.has(task.id)}
                        onChange={() => toggleSelect(task.id)}
                        className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm font-medium text-slate-800 truncate max-w-[220px]" title={task.title}>
                        {task.title}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">Added {task.createdAt}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-slate-600 bg-slate-100 px-2 py-0.5 rounded-badge font-medium">
                        {task.project}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={statusVariant[task.status]} dot>
                        {task.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={priorityVariant[task.priority]}>
                        {task.priority}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-mono font-medium ${task.status === 'Overdue' ? 'text-red-600' : 'text-slate-600'}`}>
                        {task.dueDate}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="relative">
                        <button
                          onClick={() => setOpenActionRow(openActionRow === task.id ? null : task.id)}
                          className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors opacity-0 group-hover:opacity-100"
                          aria-label="Task actions"
                        >
                          <MoreHorizontal size={15} />
                        </button>
                        {openActionRow === task.id && (
                          <div className="absolute right-0 top-full mt-1 bg-white border border-slate-200 rounded-lg shadow-card-hover z-10 py-1 w-36 fade-in">
                            <button className="flex items-center gap-2 w-full px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50 transition-colors">
                              <Eye size={13} className="text-slate-400" />
                              View details
                            </button>
                            <button className="flex items-center gap-2 w-full px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50 transition-colors">
                              <Edit2 size={13} className="text-slate-400" />
                              Edit task
                            </button>
                            <hr className="my-1 border-slate-100" />
                            <button
                              onClick={() => { setDeleteModal(task.id); setOpenActionRow(null); }}
                              className="flex items-center gap-2 w-full px-3 py-1.5 text-xs text-red-600 hover:bg-red-50 transition-colors"
                            >
                              <Trash2 size={13} />
                              Delete task
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-5 py-3 border-t border-slate-100 flex items-center justify-between">
          <p className="text-xs text-slate-400">
            Showing <span className="font-medium text-slate-600">{filtered.length}</span> of{' '}
            <span className="font-medium text-slate-600">{tasks.length}</span> tasks
          </p>
          <div className="flex items-center gap-1">
            {[1, 2, 3].map((p) => (
              <button
                key={`page-${p}`}
                className={`w-7 h-7 rounded-md text-xs font-medium transition-colors ${
                  p === 1
                    ? 'bg-primary-600 text-white' :'text-slate-500 hover:bg-slate-100'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bulk action bar */}
      {selected.size > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white rounded-xl shadow-modal px-5 py-3 flex items-center gap-4 z-30 slide-up">
          <span className="text-sm font-medium">
            {selected.size} task{selected.size > 1 ? 's' : ''} selected
          </span>
          <div className="w-px h-4 bg-white/20" />
          <button
            onClick={bulkDelete}
            className="flex items-center gap-1.5 text-sm text-red-400 hover:text-red-300 transition-colors"
          >
            <Trash2 size={14} />
            Delete all
          </button>
          <button
            onClick={() => setSelected(new Set())}
            className="text-sm text-slate-400 hover:text-white transition-colors"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Delete confirm modal */}
      <Modal
        open={deleteModal !== null}
        onClose={() => setDeleteModal(null)}
        title="Delete this task?"
      >
        <p className="text-sm text-slate-600 mb-5">
          This will permanently delete the task and all associated data. This action cannot be undone.
        </p>
        <div className="flex items-center justify-end gap-2.5">
          <button
            onClick={() => setDeleteModal(null)}
            className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 rounded-btn hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => deleteModal && confirmDelete(deleteModal)}
            className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-btn transition-colors active:scale-[0.98]"
          >
            Delete task
          </button>
        </div>
      </Modal>
    </>
  );
}