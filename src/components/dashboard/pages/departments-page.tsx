"use client";

import React from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Building2, 
  DollarSign, 
  FolderOpen,
  TrendingUp,
  Target,
  Award,
  Plus,
  ArrowRight,
  Briefcase
} from "lucide-react";

import { departments, employees, getStats } from '@/lib/mockData';

const stats = getStats();

export function DepartmentsPage() {
  const getDepartmentEmployees = (deptName: string) => {
    return employees.filter(emp => emp.department === deptName);
  };

  // const getManagerAvatar = (managerName: string) => {
  //   const manager = employees.find(emp => emp.name === managerName);
  //   return manager?.avatar || '';
  // };

  return (
    <div className="space-y-8">
      {/* Department Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
              <Building2 className="w-6 h-6 text-blue-600" />
            </div>
            <Badge className="creative-badge">Active</Badge>
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-800">{stats.departments.total}</h3>
            <p className="text-sm text-slate-600">Total Departments</p>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-sm font-medium text-green-600">All Operational</span>
            </div>
          </div>
        </div>

        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <Badge variant="secondary">Budget</Badge>
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-800">${(stats.departments.totalBudget / 1000000).toFixed(1)}M</h3>
            <p className="text-sm text-slate-600">Total Budget</p>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-green-500" />
              <span className="text-sm font-medium text-green-600">Well Funded</span>
            </div>
          </div>
        </div>

        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center">
              <FolderOpen className="w-6 h-6 text-purple-600" />
            </div>
            <Badge variant="secondary">Projects</Badge>
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-800">{stats.departments.totalProjects}</h3>
            <p className="text-sm text-slate-600">Active Projects</p>
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-purple-500" />
              <span className="text-sm font-medium text-purple-600">In Progress</span>
            </div>
          </div>
        </div>

        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center">
              <Target className="w-6 h-6 text-orange-600" />
            </div>
            <Badge className="creative-badge">Performance</Badge>
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-800">{stats.departments.averageEfficiency}%</h3>
            <p className="text-sm text-slate-600">Avg Efficiency</p>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-medium text-orange-600">Excellent</span>
            </div>
          </div>
        </div>
      </div>

      {/* Department Actions */}
      <div className="creative-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Department Overview</h2>
            <p className="text-slate-600">Manage and monitor all departments</p>
          </div>
          <Button size="sm" className="bg-indigo-600 text-slate-100 hover:bg-indigo-700">
            <Plus className="w-4 h-4 mr-2" />
            Add Department
          </Button>
        </div>
      </div>

      {/* Departments Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {departments.map((dept) => {
          const deptEmployees = getDepartmentEmployees(dept.name);
          //const managerAvatar = getManagerAvatar(dept.manager);
          
          return (
            <div key={dept.id} className="creative-card p-8 group hover:scale-105 transition-transform">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div 
                    className="w-16 h-16 rounded-3xl flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: `${dept.color}20` }}
                  >
                    <Building2 className="w-8 h-8" style={{ color: dept.color }} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-800">{dept.name}</h3>
                    <p className="text-slate-600">{dept.employeeCount} employees</p>
                  </div>
                </div>
                <Badge 
                  className="border-0 text-white"
                  style={{ backgroundColor: dept.color }}
                >
                  {dept.efficiency}% efficient
                </Badge>
              </div>

              {/* Manager Info */}
              <div className="flex items-center gap-3 mb-6 p-4 bg-slate-50 rounded-xl">
                <Avatar className="w-12 h-12 border-2 border-white shadow-md">
                  <AvatarFallback className="text-sm font-semibold">
                    {dept.manager.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-slate-800">{dept.manager}</p>
                  <p className="text-sm text-slate-500">Department Manager</p>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center p-4 bg-slate-50 rounded-xl">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <DollarSign className="w-5 h-5 text-slate-600" />
                    <span className="text-sm font-medium text-slate-600">Budget</span>
                  </div>
                  <p className="text-xl font-bold text-slate-800">${(dept.budget / 1000)}K</p>
                </div>
                <div className="text-center p-4 bg-slate-50 rounded-xl">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <FolderOpen className="w-5 h-5 text-slate-600" />
                    <span className="text-sm font-medium text-slate-600">Projects</span>
                  </div>
                  <p className="text-xl font-bold text-slate-800">{dept.projects}</p>
                </div>
              </div>

              {/* Efficiency Progress */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700">Department Efficiency</span>
                  <span className="text-sm font-bold text-slate-800">{dept.efficiency}%</span>
                </div>
                <Progress 
                  value={dept.efficiency} 
                  className="h-3"
                  style={{ 
                    backgroundColor: `${dept.color}20`,
                  }}
                />
              </div>

              {/* Employee Avatars */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="avatar-stack">
                    {deptEmployees.slice(0, 3).map((employee) => (
                      <Avatar key={employee.id} className="avatar w-10 h-10">
                        <AvatarFallback className="text-sm">
                          {employee.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                    {deptEmployees.length > 3 && (
                      <div className="avatar w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center border-2 border-white">
                        <span className="text-xs font-medium text-slate-600">+{deptEmployees.length - 3}</span>
                      </div>
                    )}
                  </div>
                  <span className="text-sm text-slate-500">Team Members</span>
                </div>
                <Button variant="outline" size="sm" className="group-hover:bg-slate-100">
                  <ArrowRight className="w-4 h-4 mr-2" />
                  View Details
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
} 