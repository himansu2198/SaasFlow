import React from 'react';
import AppLayout from '@/components/AppLayout';
import AdminHeader from './components/AdminHeader';
import AdminKpiGrid from './components/AdminKpiGrid';
import PlatformDauChart from './components/PlatformDauChart';
import UserManagementTable from './components/UserManagementTable';
import RecentSignups from './components/RecentSignups';

export default function AdminPanelPage() {
  return (
    <AppLayout activeRoute="/admin-panel">
      <div className="space-y-6">
        <AdminHeader />
        <AdminKpiGrid />
        {/* Chart + Signups */}
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-5">
          <div className="lg:col-span-2">
            <PlatformDauChart />
          </div>
          <div className="lg:col-span-1">
            <RecentSignups />
          </div>
        </div>
        {/* User management */}
        <UserManagementTable />
      </div>
    </AppLayout>
  );
}