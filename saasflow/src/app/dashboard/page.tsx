import React from 'react';
import AppLayout from '@/components/AppLayout';
import DashboardHeader from './components/DashboardHeader';
import MetricsBentoGrid from './components/MetricsBentoGrid';
import TaskCompletionChart from './components/TaskCompletionChart';
import ContentPublishedChart from './components/ContentPublishedChart';
import RecentTasksTable from './components/RecentTasksTable';
import ActivityFeed from './components/ActivityFeed';

export default function DashboardPage() {
  return (
    <AppLayout activeRoute="/dashboard">
      <div className="space-y-6">
        <DashboardHeader />
        <MetricsBentoGrid />
        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-5 xl:grid-cols-5 2xl:grid-cols-5 gap-5">
          <div className="lg:col-span-3">
            <TaskCompletionChart />
          </div>
          <div className="lg:col-span-2">
            <ContentPublishedChart />
          </div>
        </div>
        {/* Tasks + Activity */}
        <div className="grid grid-cols-1 xl:grid-cols-3 2xl:grid-cols-3 gap-5">
          <div className="xl:col-span-2">
            <RecentTasksTable />
          </div>
          <div className="xl:col-span-1">
            <ActivityFeed />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}