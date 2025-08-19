"use client";

import React, { useState } from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ViewToggle } from "@/components/ui/view-toggle";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  TrendingUp, 
  TrendingDown, 
  // BarChart3, 
  // PieChart, 
  // LineChart,
  DollarSign,
  Users,
  Target,
  Activity,
  ArrowUp,
  ArrowDown,
  Calendar,
  Filter,
  Download
} from "lucide-react";

import { 
  LineChart as RechartsLineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  // Legend, 
  ResponsiveContainer,
  AreaChart as RechartsAreaChart,
  Area,
  BarChart as RechartsBarChart,
  Bar,
  PieChart as RechartsPieChart,
  Cell,
  Pie,
  // RadarChart,
  // PolarGrid,
  // PolarAngleAxis,
  // PolarRadiusAxis,
  // Radar,
  // ComposedChart
} from 'recharts';

// import { getStats } from '@/lib/mockData';

type ViewType = 'chart' | 'table';

// const stats = getStats();

// const COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

const chartData = [
  { name: 'Jan', revenue: 4000, employees: 12, efficiency: 65 },
  { name: 'Feb', revenue: 3000, employees: 14, efficiency: 70 },
  { name: 'Mar', revenue: 5000, employees: 16, efficiency: 75 },
  { name: 'Apr', revenue: 4500, employees: 18, efficiency: 80 },
  { name: 'May', revenue: 6000, employees: 20, efficiency: 85 },
  { name: 'Jun', revenue: 5500, employees: 22, efficiency: 88 },
];

const departmentData = [
  { name: 'IT', value: 30, color: '#6366f1' },
  { name: 'Sales', value: 25, color: '#8b5cf6' },
  { name: 'Marketing', value: 20, color: '#06b6d4' },
  { name: 'HR', value: 15, color: '#10b981' },
  { name: 'Finance', value: 10, color: '#f59e0b' },
];

const performanceMetrics = [
  { metric: 'Revenue Growth', value: 23.5, change: 5.2, trend: 'up' },
  { metric: 'Employee Satisfaction', value: 87.2, change: 2.1, trend: 'up' },
  { metric: 'Project Completion', value: 92.8, change: -1.3, trend: 'down' },
  { metric: 'System Uptime', value: 99.2, change: 0.8, trend: 'up' },
  { metric: 'Cost Efficiency', value: 78.9, change: 3.7, trend: 'up' },
];

export function AnalyticsPage() {
  const [currentView, setCurrentView] = useState<ViewType>('chart');

  return (
    <div className="space-y-8">
      {/* Analytics Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
            <Badge className="creative-badge">Revenue</Badge>
          </div>
          <div className="space-y-2">
                         <h3 className="text-2xl font-bold text-slate-800">$2.4M</h3>
            <p className="text-sm text-slate-600">Total Revenue</p>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-sm font-medium text-green-600">+12.5%</span>
            </div>
          </div>
        </div>

        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <Badge className="bg-purple-100 text-purple-800 border-0">Growth</Badge>
          </div>
          <div className="space-y-2">
                         <h3 className="text-2xl font-bold text-slate-800">15%</h3>
            <p className="text-sm text-slate-600">Employee Growth</p>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-purple-500" />
              <span className="text-sm font-medium text-purple-600">Steady Growth</span>
            </div>
          </div>
        </div>

        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
              <Target className="w-6 h-6 text-green-600" />
            </div>
            <Badge className="bg-green-100 text-green-800 border-0">Performance</Badge>
          </div>
          <div className="space-y-2">
                         <h3 className="text-2xl font-bold text-slate-800">92%</h3>
            <p className="text-sm text-slate-600">Project Success</p>
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-green-500" />
              <span className="text-sm font-medium text-green-600">Above Target</span>
            </div>
          </div>
        </div>

        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-orange-600" />
            </div>
            <Badge className="bg-orange-100 text-orange-800 border-0">Efficiency</Badge>
          </div>
          <div className="space-y-2">
                         <h3 className="text-2xl font-bold text-slate-800">85%</h3>
            <p className="text-sm text-slate-600">Avg Efficiency</p>
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-medium text-orange-600">Optimized</span>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Controls */}
      <div className="creative-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Analytics Dashboard</h2>
            <p className="text-slate-600">Comprehensive business insights and metrics</p>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <Calendar className="w-4 h-4 mr-2" />
              Date Range
            </Button>
              <ViewToggle 
               currentView={currentView} 
               onViewChange={(view) => setCurrentView(view as ViewType)}
               availableViews={['chart', 'table']}
              />
            <Button size="sm" className="bg-indigo-600 text-slate-100 hover:bg-indigo-700">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Content based on view */}
      {currentView === 'chart' && (
        <div className="space-y-8">
          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Revenue Trend */}
            <div className="creative-card p-8">
              <h3 className="text-xl font-bold text-slate-800 mb-6">Revenue Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsAreaChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="revenue" stroke="#6366f1" fill="#6366f1" fillOpacity={0.3} />
                </RechartsAreaChart>
              </ResponsiveContainer>
            </div>

            {/* Employee Growth */}
            <div className="creative-card p-8">
              <h3 className="text-xl font-bold text-slate-800 mb-6">Employee Growth</h3>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsLineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="employees" stroke="#8b5cf6" strokeWidth={3} />
                </RechartsLineChart>
              </ResponsiveContainer>
            </div>

            {/* Department Distribution */}
            <div className="creative-card p-8">
              <h3 className="text-xl font-bold text-slate-800 mb-6">Department Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsPieChart>
                  <Pie
                    data={departmentData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                                         label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {departmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>

            {/* Efficiency Metrics */}
            <div className="creative-card p-8">
              <h3 className="text-xl font-bold text-slate-800 mb-6">Efficiency Metrics</h3>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsBarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="efficiency" fill="#10b981" />
                </RechartsBarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="creative-card p-8">
            <h3 className="text-xl font-bold text-slate-800 mb-6">Key Performance Indicators</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {performanceMetrics.map((metric, index) => (
                <div key={index} className="creative-card p-6 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-slate-800">{metric.metric}</h4>
                    <div className={`flex items-center gap-1 ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                      {metric.trend === 'up' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
                      <span className="text-sm font-medium">{metric.change}%</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-slate-800">{metric.value}%</span>
                      <Badge className={`${metric.trend === 'up' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'} border-0`}>
                        {metric.trend === 'up' ? 'Growing' : 'Declining'}
                      </Badge>
                    </div>
                    <Progress value={metric.value} className="h-2" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {currentView === 'table' && (
        <div className="creative-card p-8 text-primary-foreground">
          <h3 className="text-xl font-bold text-slate-800 mb-6">Analytics Data Table</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Metric</TableHead>
                <TableHead>Current Value</TableHead>
                <TableHead>Change</TableHead>
                <TableHead>Trend</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {performanceMetrics.map((metric, index) => (
                <TableRow key={index} className="hover:bg-slate-50">
                  <TableCell className="font-medium">{metric.metric}</TableCell>
                  <TableCell className="font-bold">{metric.value}%</TableCell>
                  <TableCell className={`${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {metric.trend === 'up' ? '+' : ''}{metric.change}%
                  </TableCell>
                  <TableCell>
                    <div className={`flex items-center gap-1 ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                      {metric.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      <span className="capitalize">{metric.trend}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={`${metric.trend === 'up' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'} border-0`}>
                      {metric.trend === 'up' ? 'Growing' : 'Declining'}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
} 