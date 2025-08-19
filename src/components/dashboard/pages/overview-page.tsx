"use client";

import React from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Users, 
  Building2, 
  Activity, 
  DollarSign, 
  ArrowUpRight,
  CheckCircle,
  AlertCircle,
  Clock,
  Plus,
  ArrowRight,
  Target,
  Zap,
  TrendingUp
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

import { 
  employees, 
  departments, 
  getStats
} from '@/lib/mockData';

const stats = getStats();

// Mock data for charts
const performanceData = [
  { name: 'Jan', value: 85 },
  { name: 'Feb', value: 78 },
  { name: 'Mar', value: 92 },
  { name: 'Apr', value: 88 },
  { name: 'May', value: 95 },
  { name: 'Jun', value: 89 },
];

const departmentData = [
  { name: 'IT', value: 35, color: '#6366f1' },
  { name: 'Sales', value: 25, color: '#10b981' },
  { name: 'Marketing', value: 20, color: '#f59e0b' },
  { name: 'HR', value: 20, color: '#ef4444' },
];

const workflowSteps = [
  { id: 1, title: 'Request Received', status: 'completed', assignees: [1, 2] },
  { id: 2, title: 'Analysis & Planning', status: 'in-progress', assignees: [3, 4] },
  { id: 3, title: 'Development', status: 'pending', assignees: [5, 6] },
  { id: 4, title: 'Testing & QA', status: 'pending', assignees: [7, 8] },
  { id: 5, title: 'Deployment', status: 'pending', assignees: [9, 10] },
];

export function OverviewPage() {
  return (
    <div className="space-y-8 mt-36 sm:mt-0">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <Badge className="creative-badge">Active</Badge>
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-800">{stats.employees.total}</h3>
            <p className="text-sm text-slate-600">Total Employees</p>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-sm font-medium text-green-600">+2.5%</span>
            </div>
          </div>
        </div>

        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
              <Building2 className="w-6 h-6 text-green-600" />
            </div>
            <Badge className="creative-badge">Operational</Badge>
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-800">{departments.length}</h3>
            <p className="text-sm text-slate-600">Departments</p>
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-blue-500" />
              <span className="text-sm font-medium text-blue-600">92% Efficiency</span>
            </div>
          </div>
        </div>

        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-purple-600" />
            </div>
            <Badge className="creative-badge">Live</Badge>
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-800">{stats.systems.uptime}%</h3>
            <p className="text-sm text-slate-600">System Uptime</p>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-500" />
              <span className="text-sm font-medium text-yellow-600">Excellent</span>
            </div>
          </div>
        </div>

        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-orange-600" />
            </div>
            <Badge className="creative-badge">Growing</Badge>
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-800">$2.4M</h3>
            <p className="text-sm text-slate-600">Monthly Revenue</p>
            <div className="flex items-center gap-2">
              <ArrowUpRight className="w-4 h-4 text-green-500" />
              <span className="text-sm font-medium text-green-600">+15.3%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Workflow Process */}
      <div className="creative-card p-4 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 space-y-4 sm:space-y-0">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-2">Project Workflow</h2>
            <p className="text-slate-600">Track the progress of your current projects</p>
          </div>
          <Button size="sm" className="bg-indigo-600 text-slate-100 hover:bg-indigo-700 w-full sm:w-auto">
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>

        <div className="relative">
          <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0 sm:space-x-4 overflow-x-auto scrollbar-hidden`}>
            {workflowSteps.map((step, index) => (
              <div key={step.id} className="flex flex-col items-center relative">
                {/* Step */}
                <div className={`process-step w-full sm:w-48 ${
                  step.status === 'completed' ? 'border-green-500 bg-green-50' :
                  step.status === 'in-progress' ? 'border-blue-500 bg-blue-50' :
                  'border-slate-200 bg-slate-50'
                } ${index < workflowSteps.length - 1 ? 'workflow-line' : ''}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      step.status === 'completed' ? 'bg-green-500' :
                      step.status === 'in-progress' ? 'bg-blue-500' :
                      'bg-slate-300'
                    }`}>
                      {step.status === 'completed' ? (
                        <CheckCircle className="w-5 h-5 text-white" />
                      ) : step.status === 'in-progress' ? (
                        <Clock className="w-5 h-5 text-white" />
                      ) : (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {step.status === 'completed' ? 'Done' :
                       step.status === 'in-progress' ? 'Active' : 'Pending'}
                    </Badge>
                  </div>
                  
                  <h3 className="font-semibold text-slate-800 mb-2">{step.title}</h3>
                  
                  <div className="avatar-stack">
                    {step.assignees.map((assigneeId) => {
                      const employee = employees.find(e => e.id === assigneeId);
                      return employee ? (
                        <Avatar key={assigneeId} className="avatar w-8 h-8">
                          <AvatarImage src={employee.avatar} alt={employee.name} />
                          <AvatarFallback>{employee.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                      ) : null;
                    })}
                  </div>
                </div>

                {/* Connection Line */}
                {index < workflowSteps.length - 1 && (
                  <>
                    {/* Desktop connection line */}
                    <div className="hidden sm:block absolute top-8 left-full w-12 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 z-10">
                      <div className="absolute right-0 top-1/2 w-2 h-2 bg-indigo-500 rounded-full transform -translate-y-1/2"></div>
                    </div>
                    {/* Mobile connection line */}
                    <div className="sm:hidden absolute top-full left-1/2 w-0.5 h-8 bg-gradient-to-b from-indigo-500 to-purple-500 z-10 transform -translate-x-1/2">
                      <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-indigo-500 rounded-full transform -translate-x-1/2"></div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts and Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Performance Chart */}
        <div className="creative-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-slate-800">Performance Overview</h3>
              <p className="text-sm text-slate-600">Monthly performance metrics</p>
            </div>
            <Badge variant="outline" className="border-indigo-200 text-indigo-600">
              <Activity className="w-4 h-4 mr-1" />
              Trending Up
            </Badge>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#6366f1" 
                fill="url(#colorGradient)" 
              />
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Department Distribution */}
        <div className="creative-card p-6">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-2">
            <div>
              <h3 className="text-xl font-bold text-slate-800">Department Distribution</h3>
              <p className="text-sm text-slate-600">Employee distribution across departments</p>
            </div>
            <Button variant="outline" size="sm" className="text-primary-foreground shadow">
              <ArrowRight className="w-4 h-4 mr-2" />
              View Details
            </Button>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-2">
            <ResponsiveContainer width="70%" height={200}>
              <PieChart>
                <Pie
                  data={departmentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {departmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-3">
              {departmentData.map((dept) => (
                <div key={dept.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: dept.color }}
                    ></div>
                    <span className="text-sm font-medium text-slate-700">{dept.name}</span>
                  </div>
                  <span className="text-sm text-slate-500">{dept.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="creative-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-slate-800">Recent Activity</h3>
            <p className="text-sm text-slate-600">Latest updates and notifications</p>
          </div>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </div>
        <div className="space-y-4">
          {[
            { user: 'John Smith', action: 'completed task', target: 'Database Migration', time: '2 hours ago', type: 'success' },
            { user: 'Sarah Johnson', action: 'updated project', target: 'Q1 Sales Campaign', time: '4 hours ago', type: 'info' },
            { user: 'Michael Brown', action: 'added new employee', target: 'Marketing Team', time: '6 hours ago', type: 'success' },
            { user: 'System', action: 'security alert', target: 'Login Attempt', time: '8 hours ago', type: 'warning' },
          ].map((activity, index) => (
            <div key={index} className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                activity.type === 'success' ? 'bg-green-100' :
                activity.type === 'warning' ? 'bg-yellow-100' :
                'bg-blue-100'
              }`}>
                {activity.type === 'success' ? (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                ) : activity.type === 'warning' ? (
                  <AlertCircle className="w-5 h-5 text-yellow-600" />
                ) : (
                  <Activity className="w-5 h-5 text-blue-600" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm">
                  <span className="font-medium text-slate-800">{activity.user}</span>
                  <span className="text-slate-600"> {activity.action} </span>
                  <span className="font-medium text-slate-800">{activity.target}</span>
                </p>
                <p className="text-xs text-slate-500">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
} 