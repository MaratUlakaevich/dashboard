"use client";

import React, { useState } from 'react';
import { Sidebar } from './sidebar';
import { Header } from './header';
import { SearchProvider } from '@/lib/searchContext';
import { OverviewPage } from './pages/overview-page';
import { EmployeesPage } from './pages/employees-page';
import { DepartmentsPage } from './pages/departments-page';
import { SystemsPage } from './pages/systems-page';
import { SecurityPage } from './pages/security-page';
import { AnalyticsPage } from './pages/analytics-page';
import { TasksPage } from './pages/tasks-page';
import { SettingsPage } from './pages/settings-page';
import { HelpPage } from './pages/help-page';
import { DynamicDashboard } from './pages/DynamicDashboard';

export function Dashboard() {
  const [currentPage, setCurrentPage] = useState('overview');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'overview':
        return <OverviewPage />;
      case 'dynamic':
        return <DynamicDashboard />;
      case 'employees':
        return <EmployeesPage />;
      case 'departments':
        return <DepartmentsPage />;
      case 'systems':
        return <SystemsPage />;
      case 'security':
        return <SecurityPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'tasks':
        return <TasksPage />;
      case 'settings':
        return <SettingsPage />;
      case 'help':
        return <HelpPage />;
      default:
        return <OverviewPage />;
    }
  };

  return (
    <SearchProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        {/* Sidebar */}
        <Sidebar
          isCollapsed={isSidebarCollapsed}
          onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />

        {/* Header */}
        <Header
          currentPage={currentPage}
          isSidebarCollapsed={isSidebarCollapsed}
          onNavigate={setCurrentPage}
          onToggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />

        {/* Main Content */}
        <div 
          className={`transition-all duration-500 ease-in-out ${
            isSidebarCollapsed ? 'ml-0' : 'ml-64'
          } lg:ml-16 pt-4 px-4 sm:px-6 pb-6`}
        >
          {renderPage()}
        </div>
      </div>
    </SearchProvider>
  );
} 