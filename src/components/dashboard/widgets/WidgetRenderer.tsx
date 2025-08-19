"use client";

import React from 'react';
import { WidgetConfig } from '@/lib/widgetConfig';
import { BaseWidget } from './BaseWidget';
import { StatCardWidget } from './StatCardWidget';
import { ChartWidget } from './ChartWidget';
import { TaskListWidget } from './TaskListWidget';

interface WidgetRendererProps {
  config: WidgetConfig;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onToggleVisibility?: (id: string) => void;
  isEditMode?: boolean;
  isDragging?: boolean;
  onSave?: () => void;
}

export function WidgetRenderer({ 
  config, 
  onEdit,
  onDelete,
  onToggleVisibility,
  isEditMode = false,
  isDragging = false,
  onSave
}: WidgetRendererProps) {
  
  const renderWidgetContent = () => {
    switch (config.type) {
      case 'stat-card':
        return <StatCardWidget config={config} />;
        
      case 'chart-area':
      case 'chart-pie':
      case 'chart-bar':
        return <ChartWidget config={config} />;
        
      case 'task-list':
        return <TaskListWidget config={config} />;
        
      // Добавим заглушки для остальных типов виджетов
      case 'employee-list':
        return (
          <div className="text-center py-8 text-gray-500">
            <p className="text-sm">Widget &quot;Employee List&quot;</p>
            <p className="text-xs mt-1">In development...</p>
          </div>
        );
        
      case 'system-status':
        return (
          <div className="text-center py-8 text-gray-500">
            <p className="text-sm">Widget &quot;System Status&quot;</p>
            <p className="text-xs mt-1">In development...</p>
          </div>
        );
        
      case 'recent-activity':
        return (
          <div className="text-center py-8 text-gray-500">
            <p className="text-sm">Widget &quot;Recent Activity&quot;</p>
            <p className="text-xs mt-1">In development...</p>
          </div>
        );
        
      case 'department-overview':
        return (
          <div className="text-center py-8 text-gray-500">
            <p className="text-sm">Widget &quot;Department Overview&quot;</p>
            <p className="text-xs mt-1">In development...</p>
          </div>
        );
        
      case 'performance-metrics':
        return (
          <div className="text-center py-8 text-gray-500">
            <p className="text-sm">Widget &quot;Performance Metrics&quot;</p>
            <p className="text-xs mt-1">In development...</p>
          </div>
        );
        
      default:
        return (
          <div className="text-center py-8 text-gray-500">
            <p className="text-sm">Unknown widget type: {config.type}</p>
          </div>
        );
    }
  };

  return (
    <BaseWidget
      config={config}
      onEdit={onEdit}
      onDelete={onDelete}
      onToggleVisibility={onToggleVisibility}
      isEditMode={isEditMode}
      isDragging={isDragging}
      onSave={onSave}
    >
      {renderWidgetContent()}
    </BaseWidget>
  );
}