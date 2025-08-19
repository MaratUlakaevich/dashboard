"use client";

import React, { useState } from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ViewToggle } from "@/components/ui/view-toggle";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  Plus, 
  Clock, 
  // User, 
  Calendar,
  // Flag,
  MoreHorizontal,
  CheckCircle,
  Circle,
  AlertTriangle,
  Users,
  Target,
  TrendingUp,
  Filter,
  Search
} from "lucide-react";

import { tasks, employees, getStats, Task } from '@/lib/mockData';

type ViewType = 'board' | 'table' | 'list';

const stats = getStats();

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high': return { bg: 'bg-red-100', text: 'text-red-600', border: 'border-red-200' };
    case 'medium': return { bg: 'bg-yellow-100', text: 'text-yellow-600', border: 'border-yellow-200' };
    case 'low': return { bg: 'bg-green-100', text: 'text-green-600', border: 'border-green-200' };
    default: return { bg: 'bg-gray-100', text: 'text-gray-600', border: 'border-gray-200' };
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'todo': return { bg: 'bg-slate-100', text: 'text-slate-600' };
    case 'in-progress': return { bg: 'bg-blue-100', text: 'text-blue-600' };
    case 'review': return { bg: 'bg-purple-100', text: 'text-purple-600' };
    case 'done': return { bg: 'bg-green-100', text: 'text-green-600' };
    default: return { bg: 'bg-gray-100', text: 'text-gray-600' };
  }
};

const getAssigneeName = (assigneeId: number) => {
  const assignee = employees.find(emp => emp.id === assigneeId);
  return assignee ? assignee.name : 'Unassigned';
};

const getAssigneeAvatar = (assigneeId: number) => {
  const assignee = employees.find(emp => emp.id === assigneeId);
  return assignee ? assignee.avatar : '';
};

export function TasksPage() {
  const [currentView, setCurrentView] = useState<ViewType>('board');

  const todoTasks = tasks.filter(task => task.status === 'todo');
  const inProgressTasks = tasks.filter(task => task.status === 'in-progress');
  const reviewTasks = tasks.filter(task => task.status === 'review');
  const doneTasks = tasks.filter(task => task.status === 'done');

  const TaskCard = ({ task }: { task: Task }) => {
    const priorityColors = getPriorityColor(task.priority);
    const assigneeName = getAssigneeName(task.assigneeId);
    const assigneeAvatar = getAssigneeAvatar(task.assigneeId);

    return (
      <div className="creative-card p-4 mb-4 hover:scale-105 transition-transform cursor-pointer">
        <div className="flex items-start justify-between mb-3">
          <h4 className="font-semibold text-slate-800 text-sm leading-tight">{task.title}</h4>
          <Badge className={`${priorityColors.bg} ${priorityColors.text} border-0 text-xs capitalize`}>
            {task.priority}
          </Badge>
        </div>
        
        <p className="text-sm text-slate-600 mb-4 line-clamp-2">{task.description}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar className="w-6 h-6">
              <AvatarImage src={assigneeAvatar} alt={assigneeName} />
              <AvatarFallback className="text-xs">
                {assigneeName.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <span className="text-xs text-slate-500">{assigneeName}</span>
          </div>
          
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="text-xs">
              {task.category}
            </Badge>
            <div className="flex items-center gap-1 text-xs text-slate-500">
              <Calendar className="w-3 h-3" />
              {task.dueDate}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Task Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
              <Target className="w-6 h-6 text-blue-600" />
            </div>
            <Badge className="creative-badge">Total</Badge>
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-800">{stats.tasks.total}</h3>
            <p className="text-sm text-slate-600">Total Tasks</p>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-500" />
              <span className="text-sm font-medium text-blue-600">Active Project</span>
            </div>
          </div>
        </div>

        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
            <Badge className="bg-orange-100 text-orange-800 border-0">Progress</Badge>
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-800">{stats.tasks.inProgress}</h3>
            <p className="text-sm text-slate-600">In Progress</p>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-medium text-orange-600">Team Working</span>
            </div>
          </div>
        </div>

        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <Badge className="bg-green-100 text-green-800 border-0">Complete</Badge>
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-800">{stats.tasks.done}</h3>
            <p className="text-sm text-slate-600">Completed</p>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span className="text-sm font-medium text-green-600">Well Done</span>
            </div>
          </div>
        </div>

        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-purple-600" />
            </div>
            <Badge className="bg-purple-100 text-purple-800 border-0">Success</Badge>
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-800">{stats.tasks.completionRate}%</h3>
            <p className="text-sm text-slate-600">Completion Rate</p>
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-purple-500" />
              <span className="text-sm font-medium text-purple-600">Excellent</span>
            </div>
          </div>
        </div>
      </div>

      {/* Task Controls */}
      <div className="creative-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Task Management</h2>
            <p className="text-slate-600">Organize and track project progress</p>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
            <ViewToggle 
              currentView={currentView} 
              onViewChange={(view) => setCurrentView(view as ViewType)}
              availableViews={['board', 'table', 'list']}
            />
            <Button size="sm" className="bg-indigo-600 text-slate-100 hover:bg-indigo-700">
              <Plus className="w-4 h-4 mr-2" />
              Add Task
            </Button>
          </div>
        </div>
      </div>

      {/* Content based on view */}
      {currentView === 'board' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* To Do Column */}
          <div className="creative-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-slate-400 rounded-full"></div>
                <h3 className="font-semibold text-slate-800">To Do</h3>
              </div>
              <Badge variant="secondary">{todoTasks.length}</Badge>
            </div>
            <div className="space-y-4">
              {todoTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>

          {/* In Progress Column */}
          <div className="creative-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <h3 className="font-semibold text-slate-800">In Progress</h3>
              </div>
              <Badge variant="secondary">{inProgressTasks.length}</Badge>
            </div>
            <div className="space-y-4">
              {inProgressTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>

          {/* Review Column */}
          <div className="creative-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <h3 className="font-semibold text-slate-800">Review</h3>
              </div>
              <Badge variant="secondary">{reviewTasks.length}</Badge>
            </div>
            <div className="space-y-4">
              {reviewTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>

          {/* Done Column */}
          <div className="creative-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <h3 className="font-semibold text-slate-800">Done</h3>
              </div>
              <Badge variant="secondary">{doneTasks.length}</Badge>
            </div>
            <div className="space-y-4">
              {doneTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>
        </div>
      )}

      {currentView === 'table' && (
        <div className="creative-card p-8">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Task</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Assignee</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Due Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tasks.map((task) => {
                const priorityColors = getPriorityColor(task.priority);
                const statusColors = getStatusColor(task.status);
                const assigneeName = getAssigneeName(task.assigneeId);
                const assigneeAvatar = getAssigneeAvatar(task.assigneeId);
                
                return (
                  <TableRow key={task.id} className="hover:bg-slate-50">
                    <TableCell>
                      <div>
                        <p className="font-medium text-slate-800">{task.title}</p>
                        <p className="text-sm text-slate-500 line-clamp-1">{task.description}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={`${statusColors.bg} ${statusColors.text} border-0 capitalize`}>
                        {task.status.replace('-', ' ')}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={`${priorityColors.bg} ${priorityColors.text} border-0 capitalize`}>
                        {task.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={assigneeAvatar} alt={assigneeName} />
                          <AvatarFallback className="text-xs">
                            {assigneeName.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{assigneeName}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{task.category}</Badge>
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">{task.dueDate}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}

      {currentView === 'list' && (
        <div className="space-y-4">
          {tasks.map((task) => {
            const priorityColors = getPriorityColor(task.priority);
            const statusColors = getStatusColor(task.status);
            const assigneeName = getAssigneeName(task.assigneeId);
            const assigneeAvatar = getAssigneeAvatar(task.assigneeId);
            
            return (
              <div key={task.id} className="creative-card p-6 hover:bg-slate-50 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-4">
                    <Circle className="w-5 h-5 text-slate-400" />
                    <div>
                      <h4 className="font-semibold text-slate-800">{task.title}</h4>
                      <p className="text-sm text-slate-500">{task.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={`${priorityColors.bg} ${priorityColors.text} border-0 capitalize`}>
                      {task.priority}
                    </Badge>
                    <Badge className={`${statusColors.bg} ${statusColors.text} border-0 capitalize`}>
                      {task.status.replace('-', ' ')}
                    </Badge>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Avatar className="w-6 h-6">
                        <AvatarImage src={assigneeAvatar} alt={assigneeName} />
                        <AvatarFallback className="text-xs">
                          {assigneeName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-slate-600">{assigneeName}</span>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {task.category}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-3 text-sm text-slate-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {task.dueDate}
                    </div>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
} 