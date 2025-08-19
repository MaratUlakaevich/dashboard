"use client";

import React from 'react';
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Building2, 
  Activity, 
  DollarSign,
  Server,
  Shield,
  TrendingUp,
  TrendingDown,
  Minus
} from "lucide-react";
import { WidgetConfig } from '@/lib/widgetConfig';
import { getStats } from '@/lib/mockData';

const ICONS = {
  Users,
  Building2,
  Activity,
  DollarSign,
  Server,
  Shield,
  TrendingUp
};

const COLORS = {
  blue: 'bg-blue-100 text-blue-600',
  green: 'bg-green-100 text-green-600',
  purple: 'bg-purple-100 text-purple-600',
  yellow: 'bg-yellow-100 text-yellow-600',
  red: 'bg-red-100 text-red-600',
  indigo: 'bg-indigo-100 text-indigo-600'
};

interface StatCardWidgetProps {
  config: WidgetConfig;
  isEditMode?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
  onToggleVisibility?: () => void;
}

export function StatCardWidget({ 
  config, 
  isEditMode, 
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onEdit, 
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onDelete, 
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onToggleVisibility 
}: StatCardWidgetProps) {
  const stats = getStats();
  const settings = config.settings;
  
  // Get value by path (e.g. 'employees.total')
  const getValue = (path: string): number | string => {
    const keys = path.split('.');
    let value: unknown = stats;
    
    for (const key of keys) {
      if (value && typeof value === 'object') {
        value = (value as Record<string, unknown>)[key];
      } else {
        return 0;
      }
    }
    
    return (value as number | string) ?? 0;
  };

  const formatValue = (value: number | string): string => {
    if (typeof value === 'string') return value;
    
    if (settings.format === 'currency') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(value);
    }
    
    if (settings.format === 'percentage') {
      return `${value}%`;
    }
    
    // Default number formatting
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(1)}M`;
    } else if (value >= 1000) {
      return `${(value / 1000).toFixed(1)}K`;
    }
    
    return value.toString();
  };

  const rawValue = getValue(settings.metric as string);
  const formattedValue = formatValue(rawValue as number);
  const IconComponent = ICONS[settings.icon as keyof typeof ICONS] || Activity;
  const colorClass = COLORS[settings.color as keyof typeof COLORS] || COLORS.blue;

  // Trend determination
  const getTrendIcon = () => {
    if (!settings.showTrend || !settings.trendValue) return null;
    
    const trendValue = settings.trendValue.toString();
    if (trendValue.includes('+')) return <TrendingUp className="w-4 h-4 text-green-500" />;
    if (trendValue.includes('-')) return <TrendingDown className="w-4 h-4 text-red-500" />;
    return <Minus className="w-4 h-4 text-gray-500" />;
  };

  const getTrendColor = () => {
    if (!settings.trendValue) return 'text-gray-600';
    
    const trendValue = settings.trendValue.toString();
    if (trendValue.includes('+')) return 'text-green-600';
    if (trendValue.includes('-')) return 'text-red-600';
    return 'text-gray-600';
  };

  return (
    <div className="space-y-3">
      {/* Icon and Badge */}
      <div className="flex items-center justify-between">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${colorClass}`}>
          <IconComponent className="w-6 h-6" />
        </div>
        <Badge className="creative-badge text-xs">
          {isEditMode ? 'Edit Mode' : 'Active'}
        </Badge>
      </div>

      {/* Value and Description */}
      <div className="space-y-1">
        <div className="flex items-baseline gap-1">
          {settings.prefix && (
            <span className="text-lg font-semibold text-slate-600">{settings.prefix}</span>
          )}
          <h3 className="text-2xl font-bold text-slate-800">
            {formattedValue}
          </h3>
          {settings.suffix && (
            <span className="text-lg font-semibold text-slate-600">{settings.suffix}</span>
          )}
        </div>
        <p className="text-sm text-slate-600">{config.title}</p>
      </div>

      {/* Trend */}
      {settings.showTrend && settings.trendValue && (
        <div className="flex items-center gap-2">
          {getTrendIcon()}
          <span className={`text-sm font-medium ${getTrendColor()}`}>
            {settings.trendValue}
          </span>
        </div>
      )}
    </div>
  );
}