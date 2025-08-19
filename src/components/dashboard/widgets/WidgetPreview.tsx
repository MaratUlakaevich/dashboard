"use client";

import React from 'react';
import { WidgetConfig } from '@/lib/widgetConfig';
import { StatCardWidget } from './StatCardWidget';
import { ChartWidget } from './ChartWidget';
import { TaskListWidget } from './TaskListWidget';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Monitor, Settings } from 'lucide-react';

interface WidgetPreviewProps {
  widget: WidgetConfig;
}

export function WidgetPreview({ widget }: WidgetPreviewProps) {
  const renderPreviewContent = () => {
    // Create a scaled-down version for preview
    const previewWidget = {
      ...widget,
      size: 'small' as const // Force small size for preview
    };

    try {
      switch (widget.type) {
        case 'stat-card':
          return (
            <div className="scale-75 transform-origin-top-left">
              <StatCardWidget
                config={previewWidget}
                isEditMode={false}
                onEdit={() => {}}
                onDelete={() => {}}
                onToggleVisibility={() => {}}
              />
            </div>
          );

        case 'chart-area':
        case 'chart-pie':
        case 'chart-bar':
          return (
            <div className="scale-75 transform-origin-top-left">
              <ChartWidget
                config={previewWidget}
                isEditMode={false}
                onEdit={() => {}}
                onDelete={() => {}}
                onToggleVisibility={() => {}}
              />
            </div>
          );

        case 'task-list':
          return (
            <div className="scale-75 transform-origin-top-left">
              <TaskListWidget
                config={previewWidget}
                isEditMode={false}
                onEdit={() => {}}
                onDelete={() => {}}
                onToggleVisibility={() => {}}
              />
            </div>
          );

        default:
          return (
            <div className="text-center py-8 text-slate-500">
              <Settings className="w-8 h-8 mx-auto mb-2" />
              <p className="text-sm">Предпросмотр недоступен</p>
              <p className="text-xs">для типа виджета: {widget.type}</p>
            </div>
          );
      }
    } catch (error) {
      console.error('Error rendering widget preview:', error);
      return (
        <div className="text-center py-8 text-red-500">
          <Monitor className="w-8 h-8 mx-auto mb-2" />
          <p className="text-sm">Ошибка предпросмотра</p>
          <p className="text-xs">Проверьте настройки виджета</p>
        </div>
      );
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <Monitor className="w-4 h-4" />
          Live Preview
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="p-4 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 rounded-lg min-h-[200px] relative overflow-hidden">
          {/* Grid background for better visibility */}
          <div className="absolute inset-0 opacity-[0.02]" 
               style={{
                 backgroundImage: `url("data:image/svg+xml,%3csvg width='20' height='20' xmlns='http://www.w3.org/2000/svg'%3e%3cdefs%3e%3cpattern id='grid' width='20' height='20' patternUnits='userSpaceOnUse'%3e%3cpath d='M 20 0 L 0 0 0 20' fill='none' stroke='%23000000' stroke-width='1'/%3e%3c/pattern%3e%3c/defs%3e%3crect width='100%25' height='100%25' fill='url(%23grid)' /%3e%3c/svg%3e")`
               }}
          />
          
          {/* Preview content */}
          <div className="relative">
            {renderPreviewContent()}
          </div>
          
          {/* Preview label */}
          <div className="absolute bottom-2 right-2">
            <div className="px-2 py-1 bg-white/80 backdrop-blur-sm rounded-full text-xs text-slate-500 border border-white/40">
              Preview
            </div>
          </div>
        </div>
        
        {/* Widget info */}
        <div className="mt-3 p-3 bg-slate-50 rounded-lg">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <span className="font-medium text-slate-600">Type:</span>
              <div className="text-slate-800 capitalize">{widget.type.replace('-', ' ')}</div>
            </div>
            <div>
              <span className="font-medium text-slate-600">Size:</span>
              <div className="text-slate-800 capitalize">{widget.size}</div>
            </div>
          </div>
          
          {widget.settings && Object.keys(widget.settings).length > 0 && (
            <div className="mt-3 pt-3 border-t border-slate-200">
              <span className="font-medium text-slate-600 text-xs">Active Settings:</span>
              <div className="mt-1 flex flex-wrap gap-1">
                {Object.entries(widget.settings)
                  .filter(([, value]) => value !== undefined && value !== null && value !== '')
                  .slice(0, 3)
                  .map(([key, value]) => (
                    <span key={key} className="px-2 py-1 bg-white rounded text-xs text-slate-600 border">
                      {key}: {String(value)}
                    </span>
                  ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
