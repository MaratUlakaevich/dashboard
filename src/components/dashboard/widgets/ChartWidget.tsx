"use client";

import React from 'react';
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
  Cell,
  BarChart,
  Bar
} from 'recharts';
import { WidgetConfig } from '@/lib/widgetConfig';
import { departments, performanceData } from '@/lib/mockData';

interface ChartWidgetProps {
  config: WidgetConfig;
  isEditMode?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
  onToggleVisibility?: () => void;
}

export function ChartWidget({ 
  config, 
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  isEditMode, 
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onEdit, 
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onDelete, 
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onToggleVisibility 
}: ChartWidgetProps) {
  const settings = config.settings;

  // Prepare data based on source
  const getChartData = () => {
    switch (settings.dataSource) {
      case 'performance':
        return performanceData.map(item => ({
          name: item.month,
          value: item[settings.metric as keyof typeof item] || 0,
          revenue: item.revenue,
          profit: item.profit,
          users: item.users
        }));
        
      case 'departments':
        return departments.map(dept => ({
          name: dept.name,
          value: dept[settings.metric as keyof typeof dept] || 0,
          color: dept.color,
          employeeCount: dept.employeeCount,
          budget: dept.budget,
          efficiency: dept.efficiency
        }));
        
      default:
        return [];
    }
  };

  const data = getChartData();

  const renderAreaChart = () => (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        {settings.showGrid && <CartesianGrid strokeDasharray="3 3" className="opacity-30" />}
        <XAxis 
          dataKey="name" 
          className="text-xs text-slate-600"
          axisLine={false}
          tickLine={false}
        />
        <YAxis 
          className="text-xs text-slate-600"
          axisLine={false}
          tickLine={false}
        />
        <Tooltip 
          contentStyle={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            border: 'none',
            borderRadius: '12px',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)'
          }}
        />
        <Area
          type="monotone"
          dataKey="value"
          stroke={settings.color || '#6366f1'}
          fill={settings.color || '#6366f1'}
          fillOpacity={0.2}
          strokeWidth={2}
        />
      </AreaChart>
    </ResponsiveContainer>
  );

  const renderPieChart = () => (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius="80%"
          dataKey="value"
          label={settings.showLabels ? ({ name, percent }) => 
            `${name} ${percent ? (percent * 100).toFixed(0) : 0}%` : false}
        >
          {data.map((entry, index) => (
            <Cell 
              key={`cell-${index}`} 
              fill={(entry as { color?: string }).color || `hsl(${index * 45}, 70%, 60%)`} 
            />
          ))}
        </Pie>
        {settings.showLegend && <Tooltip />}
      </PieChart>
    </ResponsiveContainer>
  );

  const renderBarChart = () => (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        {settings.showGrid && <CartesianGrid strokeDasharray="3 3" className="opacity-30" />}
        <XAxis 
          dataKey="name" 
          className="text-xs text-slate-600"
          axisLine={false}
          tickLine={false}
        />
        <YAxis 
          className="text-xs text-slate-600"
          axisLine={false}
          tickLine={false}
        />
        <Tooltip 
          contentStyle={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            border: 'none',
            borderRadius: '12px',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)'
          }}
        />
        <Bar
          dataKey="value"
          fill={settings.color || '#6366f1'}
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );

  const getChartHeight = () => {
    switch (config.height) {
      case 'compact': return '200px';
      case 'normal': return '500px';
      case 'tall': return '800px';
      case 'extra-tall': return '1100px';
      default: return '200px';
    }
  };

  const renderChart = () => {
    switch (config.type) {
      case 'chart-area':
        return renderAreaChart();
      case 'chart-pie':
        return renderPieChart();
      case 'chart-bar':
        return renderBarChart();
      default:
        return renderAreaChart();
    }
  };

  return (
    <div style={{ height: getChartHeight() }}>
      {renderChart()}
    </div>
  );
}