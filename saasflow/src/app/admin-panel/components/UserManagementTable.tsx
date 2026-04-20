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
  ShieldCheck,
  ShieldOff,
  ChevronUp,
  ChevronDown,
  Users,
  Download,
} from 'lucide-react';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';

type UserRole = 'Admin' | 'User';
type UserStatus = 'Active' | 'Suspended' | 'Pending' | 'Banned';
type UserPlan = 'Free' | 'Pro' | 'Business';

interface PlatformUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  plan: UserPlan;
  tasksCount: number;
  contentCount: number;
  lastActive: string;
  joinedAt: string;
  initials: string;
  avatarColor: string;
}

const statusVariant: Record<UserStatus, 'success' | 'danger' | 'warning' | 'neutral'> = {
  Active: 'success',
  Suspended: 'warning',
  Pending: 'neutral',
  Banned: 'danger',
};

const planVariant: Record<UserPlan, 'info' | 'primary' | 'success'> = {
  Free: 'info',
  Pro: 'primary',
  Business: 'success',
};

// Backend integration: Replace with Supabase query — select profiles.*, count(tasks.id), count(content.id) from profiles left join tasks on tasks.user_id = profiles.id left join content on content.user_id = profiles.id group by profiles.id order by profiles.created_at desc
const MOCK_USERS: PlatformUser[] = [
  { id: 'usr-001', name: 'Jamie Rivera', email: 'jamie@saasflow.io', role: 'User', status: 'Active', plan: 'Pro', tasksCount: 181, contentCount: 34, lastActive: 'Just now', joinedAt: 'Jan 12, 2026', initials: 'JR', avatarColor: 'bg-primary-500' },
  { id: 'usr-002', name: 'Marcus Kim', email: 'marcus@velotek.com', role: 'User', status: 'Active', plan: 'Business', tasksCount: 342, contentCount: 87, lastActive: '5 min ago', joinedAt: 'Feb 3, 2026', initials: 'MK', avatarColor: 'bg-cyan-500' },
  { id: 'usr-003', name: 'Priya Nair', email: 'priya@designhive.co', role: 'User', status: 'Active', plan: 'Pro', tasksCount: 94, contentCount: 21, lastActive: '2 min ago', joinedAt: 'Apr 20, 2026', initials: 'PN', avatarColor: 'bg-violet-500' },
  { id: 'usr-004', name: 'Carlos Mendez', email: 'c.mendez@techloop.io', role: 'User', status: 'Pending', plan: 'Free', tasksCount: 0, contentCount: 0, lastActive: '18 min ago', joinedAt: 'Apr 20, 2026', initials: 'CM', avatarColor: 'bg-cyan-500' },
  { id: 'usr-005', name: 'Aisha Okonkwo', email: 'aisha@growthops.ng', role: 'User', status: 'Active', plan: 'Business', tasksCount: 218, contentCount: 56, lastActive: '1 hr ago', joinedAt: 'Apr 20, 2026', initials: 'AO', avatarColor: 'bg-emerald-500' },
  { id: 'usr-006', name: 'Tom Lindqvist', email: 'tom@studiolinq.se', role: 'User', status: 'Active', plan: 'Pro', tasksCount: 127, contentCount: 43, lastActive: '2 hr ago', joinedAt: 'Mar 15, 2026', initials: 'TL', avatarColor: 'bg-amber-500' },
  { id: 'usr-007', name: 'Yuki Tanaka', email: 'y.tanaka@keiretsu.jp', role: 'User', status: 'Suspended', plan: 'Free', tasksCount: 12, contentCount: 3, lastActive: '3 days ago', joinedAt: 'Mar 2, 2026', initials: 'YT', avatarColor: 'bg-pink-500' },
  { id: 'usr-008', name: 'Nadia Petrov', email: 'nadia@softarc.ru', role: 'User', status: 'Active', plan: 'Pro', tasksCount: 89, contentCount: 28, lastActive: '5 hr ago', joinedAt: 'Feb 28, 2026', initials: 'NP', avatarColor: 'bg-indigo-500' },
  { id: 'usr-009', name: 'Ravi Shankar', email: 'ravi@buildlabs.in', role: 'User', status: 'Active', plan: 'Business', tasksCount: 405, contentCount: 102, lastActive: 'Yesterday', joinedAt: 'Jan 25, 2026', initials: 'RS', avatarColor: 'bg-orange-500' },
  { id: 'usr-010', name: 'Elena Vasquez', email: 'elena@creatiq.mx', role: 'User', status: 'Banned', plan: 'Free', tasksCount: 7, contentCount: 18, lastActive: '2 weeks ago', joinedAt: 'Feb 10, 2026', initials: 'EV', avatarColor: 'bg-teal-500' },
  { id: 'usr-011', name: 'Daniel Osei', email: 'daniel@pixelcraft.gh', role: 'User', status: 'Active', plan: 'Pro', tasksCount: 156, contentCount: 39, lastActive: '4 hr ago', joinedAt: 'Mar 8, 2026', initials: 'DO', avatarColor: 'bg-lime-600' },
  { id: 'usr-012', name: 'Sofia Andersson', email: 'sofia@nordflow.se', role: 'Admin', status: 'Active', plan: 'Business', tasksCount: 78, contentCount: 14, lastActive: '30 min ago', joinedAt: 'Jan 5, 2026', initials: 'SA', avatarColor: 'bg-rose-500' },
];

type SortField = 'name' | 'email' | 'role' | 'status' | 'plan' | 'tasksCount' | 'contentCount' | 'lastActive' | 'joinedAt';
type SortDir = 'asc' | 'desc';

export default function UserManagementTable() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<UserStatus | 'All'>('All');
  const [planFilter, setPlanFilter] = useState<UserPlan | 'All'>('All');
  const [roleFilter, setRoleFilter] = useState<UserRole | 'All'>('All');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [sortField, setSortField] = useState<SortField>('joinedAt');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [users, setUsers] = useState(MOCK_USERS);
  const [deleteModal, setDeleteModal] = useState<string | null>(null);
  const [openActionRow, setOpenActionRow] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 8;

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  const filtered = users
    .filter((u) => {
      const q = search.toLowerCase();
      const matchSearch =
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q);
      const matchStatus = statusFilter === 'All' || u.status === statusFilter;
      const matchPlan = planFilter === 'All' || u.plan === planFilter;
      const matchRole = roleFilter === 'All' || u.role === roleFilter;
      return matchSearch && matchStatus && matchPlan && matchRole;
    })
    .sort((a, b) => {
      const dir = sortDir === 'asc' ? 1 : -1;
      const aVal = a[sortField];
      const bVal = b[sortField];
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return (aVal - bVal) * dir;
      }
      return String(aVal) > String(bVal) ? dir : -dir;
    });

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selected.size === paginated.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(paginated.map((u) => u.id)));
    }
  };

  const confirmDelete = (id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    setDeleteModal(null);
    toast.success('User account deleted');
  };

  const handleSuspend = (id: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === 'Suspended' ? 'Active' : ('Suspended' as UserStatus) }
          : u
      )
    );
    const user = users.find((u) => u.id === id);
    const nextStatus = user?.status === 'Suspended' ? 'reactivated' : 'suspended';
    toast.success(`User account ${nextStatus}`);
    setOpenActionRow(null);
  };

  const bulkSuspend = () => {
    setUsers((prev) =>
      prev.map((u) => (selected.has(u.id) ? { ...u, status: 'Suspended' as UserStatus } : u))
    );
    toast.success(`${selected.size} user${selected.size > 1 ? 's' : ''} suspended`);
    setSelected(new Set());
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ChevronUp size={11} className="text-slate-300" />;
    return sortDir === 'asc' ? (
      <ChevronUp size={11} className="text-primary-600" />
    ) : (
      <ChevronDown size={11} className="text-primary-600" />
    );
  };

  const statuses: (UserStatus | 'All')[] = ['All', 'Active', 'Pending', 'Suspended', 'Banned'];
  const plans: (UserPlan | 'All')[] = ['All', 'Free', 'Pro', 'Business'];
  const roles: (UserRole | 'All')[] = ['All', 'Admin', 'User'];

  return (
    <>
      <div className="bg-white rounded-card border border-slate-200 shadow-card">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-100">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <div className="flex items-center gap-2 flex-1">
              <Users size={16} className="text-slate-400" />
              <h3 className="text-base font-semibold text-slate-900">User Management</h3>
              <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full font-mono">
                {filtered.length} users
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {/* Search */}
              <div className="relative">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search users..."
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                  className="pl-8 pr-3 py-1.5 text-sm border border-slate-200 rounded-btn text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 w-44"
                />
              </div>
              {/* Status filter */}
              <div className="relative">
                <Filter size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <select
                  value={statusFilter}
                  onChange={(e) => { setStatusFilter(e.target.value as UserStatus | 'All'); setCurrentPage(1); }}
                  className="pl-7 pr-3 py-1.5 text-sm border border-slate-200 rounded-btn text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 bg-white appearance-none cursor-pointer"
                >
                  {statuses.map((s) => (
                    <option key={`filter-ustatus-${s.toLowerCase()}`} value={s}>{s === 'All' ? 'All Status' : s}</option>
                  ))}
                </select>
              </div>
              {/* Plan filter */}
              <select
                value={planFilter}
                onChange={(e) => { setPlanFilter(e.target.value as UserPlan | 'All'); setCurrentPage(1); }}
                className="px-3 py-1.5 text-sm border border-slate-200 rounded-btn text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 bg-white appearance-none cursor-pointer"
              >
                {plans.map((p) => (
                  <option key={`filter-plan-${p.toLowerCase()}`} value={p}>{p === 'All' ? 'All Plans' : p}</option>
                ))}
              </select>
              {/* Role filter */}
              <select
                value={roleFilter}
                onChange={(e) => { setRoleFilter(e.target.value as UserRole | 'All'); setCurrentPage(1); }}
                className="px-3 py-1.5 text-sm border border-slate-200 rounded-btn text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 bg-white appearance-none cursor-pointer"
              >
                {roles.map((r) => (
                  <option key={`filter-role-${r.toLowerCase()}`} value={r}>{r === 'All' ? 'All Roles' : r}</option>
                ))}
              </select>
              {/* Export */}
              <button
                onClick={() => toast.success('User export started — CSV will be ready shortly')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-btn border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-50 active:scale-[0.98] transition-all duration-150"
              >
                <Download size={13} />
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="w-10 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selected.size === paginated.length && paginated.length > 0}
                    onChange={toggleAll}
                    className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                  />
                </th>
                {[
                  { label: 'User', field: 'name' as SortField },
                  { label: 'Role', field: 'role' as SortField },
                  { label: 'Status', field: 'status' as SortField },
                  { label: 'Plan', field: 'plan' as SortField },
                  { label: 'Tasks', field: 'tasksCount' as SortField },
                  { label: 'Content', field: 'contentCount' as SortField },
                  { label: 'Last Active', field: 'lastActive' as SortField },
                  { label: 'Joined', field: 'joinedAt' as SortField },
                ].map((col) => (
                  <th
                    key={`admincol-${col.field}`}
                    onClick={() => handleSort(col.field)}
                    className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-700 select-none whitespace-nowrap"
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
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-4 py-12 text-center">
                    <Users size={32} className="mx-auto text-slate-200 mb-2" />
                    <p className="text-sm font-medium text-slate-500">No users match your filters</p>
                    <p className="text-xs text-slate-400 mt-1">Try adjusting your search or filter criteria</p>
                  </td>
                </tr>
              ) : (
                paginated.map((user) => (
                  <tr
                    key={user.id}
                    className={`group hover:bg-slate-50/70 transition-colors ${
                      selected.has(user.id) ? 'bg-primary-50/30' : ''
                    }`}
                  >
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selected.has(user.id)}
                        onChange={() => toggleSelect(user.id)}
                        className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-7 h-7 rounded-full ${user.avatarColor} flex items-center justify-center text-white text-xs font-semibold flex-shrink-0`}>
                          {user.initials}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-800 whitespace-nowrap">{user.name}</p>
                          <p className="text-xs text-slate-400 font-mono">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-badge ${
                        user.role === 'Admin' ?'bg-primary-50 text-primary-700 border border-primary-200' :'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}>
                        {user.role === 'Admin' && <ShieldCheck size={11} />}
                        {user.role}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={statusVariant[user.status]} dot>
                        {user.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={planVariant[user.plan]}>
                        {user.plan}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-mono text-slate-700 tabular-nums">
                        {user.tasksCount.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-mono text-slate-700 tabular-nums">
                        {user.contentCount.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-slate-500 whitespace-nowrap">{user.lastActive}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-slate-400 font-mono whitespace-nowrap">{user.joinedAt}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="relative">
                        <button
                          onClick={() =>
                            setOpenActionRow(openActionRow === user.id ? null : user.id)
                          }
                          className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors opacity-0 group-hover:opacity-100"
                          aria-label="User actions"
                        >
                          <MoreHorizontal size={15} />
                        </button>
                        {openActionRow === user.id && (
                          <div className="absolute right-0 top-full mt-1 bg-white border border-slate-200 rounded-lg shadow-card-hover z-10 py-1 w-44 fade-in">
                            <button className="flex items-center gap-2 w-full px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50 transition-colors">
                              <Eye size={13} className="text-slate-400" />
                              View profile
                            </button>
                            <button className="flex items-center gap-2 w-full px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50 transition-colors">
                              <Edit2 size={13} className="text-slate-400" />
                              Edit account
                            </button>
                            <button
                              onClick={() => handleSuspend(user.id)}
                              className="flex items-center gap-2 w-full px-3 py-1.5 text-xs text-amber-700 hover:bg-amber-50 transition-colors"
                            >
                              {user.status === 'Suspended' ? (
                                <>
                                  <ShieldCheck size={13} />
                                  Reactivate user
                                </>
                              ) : (
                                <>
                                  <ShieldOff size={13} />
                                  Suspend user
                                </>
                              )}
                            </button>
                            <hr className="my-1 border-slate-100" />
                            <button
                              onClick={() => {
                                setDeleteModal(user.id);
                                setOpenActionRow(null);
                              }}
                              className="flex items-center gap-2 w-full px-3 py-1.5 text-xs text-red-600 hover:bg-red-50 transition-colors"
                            >
                              <Trash2 size={13} />
                              Delete account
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
        <div className="px-5 py-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400">
            Showing{' '}
            <span className="font-medium text-slate-600">
              {Math.min((currentPage - 1) * perPage + 1, filtered.length)}–
              {Math.min(currentPage * perPage, filtered.length)}
            </span>{' '}
            of <span className="font-medium text-slate-600">{filtered.length}</span> users
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-2.5 py-1.5 text-xs rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={`adminpage-${i + 1}`}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-7 h-7 rounded-md text-xs font-medium transition-colors ${
                  currentPage === i + 1
                    ? 'bg-primary-600 text-white' :'text-slate-500 hover:bg-slate-100'
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-2.5 py-1.5 text-xs rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Bulk action bar */}
      {selected.size > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white rounded-xl shadow-modal px-5 py-3 flex items-center gap-4 z-30 slide-up">
          <span className="text-sm font-medium">
            {selected.size} user{selected.size > 1 ? 's' : ''} selected
          </span>
          <div className="w-px h-4 bg-white/20" />
          <button
            onClick={bulkSuspend}
            className="flex items-center gap-1.5 text-sm text-amber-400 hover:text-amber-300 transition-colors"
          >
            <ShieldOff size={14} />
            Suspend all
          </button>
          <button
            onClick={() => {
              setUsers((prev) => prev.filter((u) => !selected.has(u.id)));
              toast.success(`${selected.size} user${selected.size > 1 ? 's' : ''} deleted`);
              setSelected(new Set());
            }}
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
        title="Delete this user account?"
      >
        <div className="mb-5">
          <p className="text-sm text-slate-600 mb-2">
            This will permanently delete the user account and all associated data including tasks, projects, and content. This action cannot be undone.
          </p>
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-xs text-red-700">
            All tasks, projects, and content belonging to this user will be permanently removed from the platform.
          </div>
        </div>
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
            Delete account permanently
          </button>
        </div>
      </Modal>
    </>
  );
}