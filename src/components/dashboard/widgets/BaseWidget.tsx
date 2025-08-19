"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  MoreVertical, 
  Settings, 
  Trash2, 
  Move,
  Eye,
  EyeOff
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { WidgetConfig, WIDGET_SIZES } from '@/lib/widgetConfig';
import { cn } from '@/lib/utils';

interface BaseWidgetProps {
  config: WidgetConfig;
  children: React.ReactNode;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onToggleVisibility?: (id: string) => void;
  isEditMode?: boolean;
  isDragging?: boolean;
  onSave?: () => void;
}

export function BaseWidget({ 
  config, 
  children, 
  onEdit,
  onDelete,
  onToggleVisibility,
  isEditMode = false,
  isDragging = false,
}: BaseWidgetProps) {
  const sizeClass = WIDGET_SIZES[config.size];
  
  return (
    <div 
      className={cn(
        "widget-container transition-all duration-300",
        sizeClass,
        isDragging && "opacity-50 scale-95",
        isEditMode && "ring-2 ring-indigo-200",
        !config.isVisible && "opacity-40"
      )}
      data-widget-id={config.id}
      style={{
        gridColumn: `span ${config.size === 'small' ? 1 : config.size === 'medium' ? 2 : config.size === 'large' ? 2 : 4}`,
        gridRow: `span ${config.size === 'small' || config.size === 'medium' ? 1 : 2}`
      }}
    >
      <Card className={cn(
        "creative-card h-full relative group",
        !config.isVisible && "bg-gray-100"
      )}>
        {/* Widget Header */}
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-slate-700">
            {config.title}
          </CardTitle>
          
          {/* Widget Controls */}
          <div className={cn(
            "flex items-center gap-1 transition-opacity duration-200",
            isEditMode ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          )}>
            {/* Visibility Toggle */}
            <Button
              variant="ghost"
              size="sm"
              className="w-6 h-6 p-0 hover:bg-white/20 text-black"
              onClick={() => {
                onToggleVisibility?.(config.id);
              }}
            >
              {config.isVisible ? 
                <Eye className="w-3 h-3" /> : 
                <EyeOff className="w-3 h-3" />
              }
            </Button>

            {/* Drag Handle (only in edit mode) */}
            {isEditMode && (
              <Button
                variant="ghost"
                size="sm"
                className="w-6 h-6 p-0 hover:bg-white/20 cursor-move drag-handle text-black"
              >
                <Move className="w-3 h-3" />
              </Button>
            )}

            {/* Widget Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-6 h-6 p-0 hover:bg-white/20 text-black"
                >
                  <MoreVertical className="w-3 h-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                <DropdownMenuItem 
                  onClick={() => onEdit?.(config.id)}
                  className="flex items-center gap-2 hover:bg-primary-foreground text-primary"
                >
                  <Settings className="w-3 h-3" />
                  Configure
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => onToggleVisibility?.(config.id)}
                  className="flex items-center gap-2"
                >
                  {config.isVisible ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                  {config.isVisible ? 'Hide' : 'Show'}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={() => onDelete?.(config.id)}
                  className="flex items-center gap-2 text-red-600 hover:text-red-700"
                >
                  <Trash2 className="w-3 h-3" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>

        {/* Widget Content */}
        <CardContent className="pt-0">
          {config.isVisible ? children : (
            <div className="flex items-center justify-center h-20 text-gray-400">
              <div className="text-center">
                <EyeOff className="w-6 h-6 mx-auto mb-2" />
                <p className="text-xs">Widget hidden</p>
              </div>
            </div>
          )}
        </CardContent>

        {/* Edit Mode Overlay */}
        {isEditMode && (
          <div className="absolute inset-0 bg-indigo-500/10 rounded-lg pointer-events-none" />
        )}
      </Card>
    </div>
  );
}