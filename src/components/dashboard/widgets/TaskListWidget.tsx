"use client";

import React from 'react';
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Clock, AlertCircle, CheckCircle, Circle } from "lucide-react";
import { WidgetConfig } from '@/lib/widgetConfig';
import { tasks, getEmployeeById } from '@/lib/mockData';

interface TaskListWidgetProps {
  config: WidgetConfig;
  isEditMode?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
  onToggleVisibility?: () => void;
}

const STATUS_COLORS = {
  'todo': 'bg-gray-100 text-gray-700',
  'in-progress': 'bg-blue-100 text-blue-700',
  'review': 'bg-yellow-100 text-yellow-700',
  'done': 'bg-green-100 text-green-700'
};

const STATUS_ICONS = {
  'todo': Circle,
  'in-progress': Clock,
  'review': AlertCircle,
  'done': CheckCircle
};

const PRIORITY_COLORS = {
  'low': 'text-green-500',
  'medium': 'text-yellow-500',
  'high': 'text-red-500'
};

export function TaskListWidget({ 
  config, 
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  isEditMode, 
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onEdit, 
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onDelete, 
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onToggleVisibility 
}: TaskListWidgetProps) {
  const settings = config.settings;
  
  // Фильтрация и ограничение задач
  const filteredTasks = tasks
    .filter(task => {
      if (settings.status !== 'all' && task.status !== settings.status) return false;
      if (settings.priority !== 'all' && task.priority !== settings.priority) return false;
      return true;
    })
    .slice(0, settings.limit || 5);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return `${Math.abs(diffDays)} days ago`;
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    return `In ${diffDays} days`;
  };

  return (
    <div className="space-y-3">
      {filteredTasks.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <Circle className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">No tasks to display</p>
        </div>
      ) : (
        filteredTasks.map((task) => {
          const assignee = getEmployeeById(task.assigneeId);
          const StatusIcon = STATUS_ICONS[task.status];
          
          return (
            <div 
              key={task.id} 
              className="flex items-start gap-3 p-3 rounded-lg bg-white/50 hover:bg-white/80 transition-colors border border-white/20"
            >
              {/* Status Icon */}
              <div className="flex-shrink-0 mt-0.5">
                <StatusIcon className={`w-4 h-4 ${PRIORITY_COLORS[task.priority]}`} />
              </div>
              
              {/* Task Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-slate-800 truncate">
                      {task.title}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                      {task.description}
                    </p>
                  </div>
                  
                  {/* Status Badge */}
                  <Badge className={`text-xs ${STATUS_COLORS[task.status]}`}>
                    {task.status}
                  </Badge>
                </div>
                
                {/* Task Meta */}
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2">
                    {/* Assignee */}
                    {settings.showAssignee && assignee && (
                      <div className="flex items-center gap-1">
                        <Avatar className="w-4 h-4">
                          <AvatarImage src={assignee.avatar} />
                          <AvatarFallback className="text-xs">
                            {assignee.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-xs text-slate-600">
                          {assignee.name.split(' ')[0]}
                        </span>
                      </div>
                    )}
                    
                    {/* Category */}
                    <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
                      {task.category}
                    </span>
                  </div>
                  
                  {/* Due Date */}
                  <span className="text-xs text-slate-500">
                    {formatDate(task.dueDate)}
                  </span>
                </div>
              </div>
            </div>
          );
        })
      )}
      
      {/* Show More Link */}
      {tasks.length > (settings.limit || 5) && (
        <div className="text-center pt-2">
          <button className="text-xs text-indigo-600 hover:text-indigo-700 font-medium">
            Show more {tasks.length - (settings.limit || 5)} tasks
          </button>
        </div>
      )}
    </div>
  );
}