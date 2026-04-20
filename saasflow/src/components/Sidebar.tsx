'use client';
import React from 'react';
import Link from 'next/link';
import AppLogo from './ui/AppLogo';
import {
  LayoutDashboard,
  FolderKanban,
  FileText,
  BarChart3,
  Settings,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Bell,
  Users,
} from 'lucide-react';

interface NavItem {
  label: string;
  icon: React.ReactNode;
  href: string;
  badge?: number;
  group?: string;
}

const navItems: NavItem[] = [
  { label: 'Dashboard', icon: <LayoutDashboard size={18} />, href: '/dashboard', group: 'main' },
  { label: 'Projects', icon: <FolderKanban size={18} />, href: '/dashboard', group: 'main', badge: 3 },
  { label: 'Content Hub', icon: <FileText size={18} />, href: '/dashboard', group: 'main' },
  { label: 'Analytics', icon: <BarChart3 size={18} />, href: '/dashboard', group: 'main' },
  { label: 'Admin Panel', icon: <ShieldCheck size={18} />, href: '/admin-panel', group: 'admin' },
  { label: 'Users', icon: <Users size={18} />, href: '/admin-panel', group: 'admin' },
  { label: 'Notifications', icon: <Bell size={18} />, href: '/dashboard', group: 'account', badge: 5 },
  { label: 'Settings', icon: <Settings size={18} />, href: '/dashboard', group: 'account' },
];

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
  activeRoute?: string;
}

export default function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onMobileClose,
  activeRoute,
}: SidebarProps) {
  const groups = [
    { key: 'main', label: 'Workspace' },
    { key: 'admin', label: 'Administration' },
    { key: 'account', label: 'Account' },
  ];

  const sidebarWidth = collapsed ? 'w-16' : 'w-60';

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`hidden lg:flex flex-col ${sidebarWidth} sidebar-transition bg-white border-r border-slate-200 relative z-20 flex-shrink-0`}
      >
        <SidebarContent
          collapsed={collapsed}
          onToggleCollapse={onToggleCollapse}
          activeRoute={activeRoute}
          groups={groups}
          navItems={navItems}
        />
      </aside>

      {/* Mobile sidebar */}
      <aside
        className={`lg:hidden fixed top-0 left-0 h-full z-40 w-60 bg-white border-r border-slate-200 flex flex-col transform transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <AppLogo size={28} />
            <span className="font-semibold text-slate-900 text-sm">SaaSFlow</span>
          </div>
          <button
            onClick={onMobileClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label="Close navigation"
          >
            <ChevronLeft size={16} className="text-slate-500" />
          </button>
        </div>
        <SidebarContent
          collapsed={false}
          onToggleCollapse={onToggleCollapse}
          activeRoute={activeRoute}
          groups={groups}
          navItems={navItems}
        />
      </aside>
    </>
  );
}

function SidebarContent({
  collapsed,
  onToggleCollapse,
  activeRoute,
  groups,
  navItems,
}: {
  collapsed: boolean;
  onToggleCollapse: () => void;
  activeRoute?: string;
  groups: { key: string; label: string }[];
  navItems: NavItem[];
}) {
  return (
    <>
      {/* Logo */}
      <div className={`flex items-center ${collapsed ? 'justify-center px-0 py-4' : 'gap-2 px-4 py-4'} border-b border-slate-100`}>
        <AppLogo size={collapsed ? 28 : 28} />
        {!collapsed && (
          <span className="font-semibold text-slate-900 text-sm tracking-tight">SaaSFlow</span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2">
        {groups.map((group) => {
          const items = navItems.filter((i) => i.group === group.key);
          if (items.length === 0) return null;
          return (
            <div key={`group-${group.key}`} className="mb-4">
              {!collapsed && (
                <p className="px-2 mb-1 text-[10px] font-600 uppercase tracking-widest text-slate-400">
                  {group.label}
                </p>
              )}
              {items.map((item) => {
                const isActive = activeRoute === item.href || (activeRoute && item.href === activeRoute);
                return (
                  <Link
                    key={`nav-${item.label.toLowerCase().replace(/\s/g, '-')}`}
                    href={item.href}
                    className={`group flex items-center gap-3 px-2 py-2 rounded-lg mb-0.5 transition-all duration-150 relative ${
                      isActive
                        ? 'bg-primary-50 text-primary-600 font-medium' :'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    } ${collapsed ? 'justify-center' : ''}`}
                    title={collapsed ? item.label : undefined}
                  >
                    <span className={`flex-shrink-0 ${isActive ? 'text-primary-600' : 'text-slate-500 group-hover:text-slate-700'}`}>
                      {item.icon}
                    </span>
                    {!collapsed && (
                      <span className="text-sm flex-1 truncate">{item.label}</span>
                    )}
                    {!collapsed && item.badge !== undefined && (
                      <span className="ml-auto bg-primary-600 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                        {item.badge}
                      </span>
                    )}
                    {collapsed && item.badge !== undefined && (
                      <span className="absolute top-1 right-1 w-2 h-2 bg-primary-600 rounded-full" />
                    )}
                    {/* Tooltip for collapsed */}
                    {collapsed && (
                      <span className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity duration-150">
                        {item.label}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          );
        })}
      </nav>

      {/* User + collapse */}
      <div className="border-t border-slate-100 p-2">
        {/* User profile */}
        {!collapsed && (
          <div className="flex items-center gap-2 px-2 py-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors mb-1">
            <div className="w-7 h-7 rounded-full bg-primary-600 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
              JR
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-slate-900 truncate">Jamie Rivera</p>
              <p className="text-[10px] text-slate-400 truncate">jamie@saasflow.io</p>
            </div>
          </div>
        )}

        {/* Log out */}
        <Link
          href="/sign-up-login-screen"
          className={`group flex items-center gap-2 px-2 py-2 rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all duration-150 ${collapsed ? 'justify-center' : ''}`}
          title={collapsed ? 'Log out' : undefined}
        >
          <LogOut size={16} className="flex-shrink-0" />
          {!collapsed && <span className="text-sm">Log out</span>}
          {collapsed && (
            <span className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity duration-150">
              Log out
            </span>
          )}
        </Link>

        {/* Collapse toggle (desktop only) */}
        <button
          onClick={onToggleCollapse}
          className={`hidden lg:flex w-full items-center gap-2 px-2 py-2 rounded-lg text-slate-400 hover:bg-slate-50 hover:text-slate-700 transition-all duration-150 mt-1 ${collapsed ? 'justify-center' : ''}`}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          {!collapsed && <span className="text-xs">Collapse</span>}
        </button>
      </div>
    </>
  );
}