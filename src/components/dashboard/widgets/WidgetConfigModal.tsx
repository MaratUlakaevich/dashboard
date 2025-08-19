"use client";

import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Settings, 
  Palette, 
  BarChart3, 
  Sliders,
  Users,
  Building2,
  Activity,
  DollarSign,
  Server,
  Shield,
  CheckSquare
} from "lucide-react";
import { WidgetConfig, WidgetSize, WidgetHeight, WIDGET_TYPES } from '@/lib/widgetConfig';
import { WidgetPreview } from './WidgetPreview';

interface WidgetConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  widget: WidgetConfig | null;
  onSave: (updatedWidget: WidgetConfig) => void;
}

const ICON_OPTIONS: Record<string, { icon: React.ComponentType<React.SVGProps<SVGSVGElement>>; label: string }> = {
  Users: { icon: Users, label: 'Users' },
  Building2: { icon: Building2, label: 'Building' },
  Activity: { icon: Activity, label: 'Activity' },
  DollarSign: { icon: DollarSign, label: 'Dollar' },
  Server: { icon: Server, label: 'Server' },
  Shield: { icon: Shield, label: 'Shield' },
  CheckSquare: { icon: CheckSquare, label: 'Tasks' },
  BarChart3: { icon: BarChart3, label: 'Chart' }
};

const COLOR_OPTIONS = [
  { value: 'blue', label: 'Blue', class: 'bg-blue-100 text-blue-600' },
  { value: 'green', label: 'Green', class: 'bg-green-100 text-green-600' },
  { value: 'purple', label: 'Purple', class: 'bg-purple-100 text-purple-600' },
  { value: 'yellow', label: 'Yellow', class: 'bg-yellow-100 text-yellow-600' },
  { value: 'red', label: 'Red', class: 'bg-red-100 text-red-600' },
  { value: 'indigo', label: 'Indigo', class: 'bg-indigo-100 text-indigo-600' }
];

const SIZE_OPTIONS: { value: WidgetSize; label: string; description: string }[] = [
  { value: 'small', label: 'Small', description: '1x1 - Perfect for single metrics' },
  { value: 'medium', label: 'Medium', description: '2x1 - Good for lists and small charts' },
  { value: 'large', label: 'Large', description: '2x2 - Ideal for detailed charts' },
  { value: 'extra-large', label: 'Extra Large', description: '4x2 - Full-width dashboards' }
];

const HEIGHT_OPTIONS: { value: WidgetHeight; label: string; description: string }[] = [
  { value: 'compact', label: 'Compact', description: '128px - Perfect for metrics and stats' },
  { value: 'normal', label: 'Normal', description: '192px - Standard height for most widgets' },
  { value: 'tall', label: 'Tall', description: '256px - Great for charts and detailed views' },
  { value: 'extra-tall', label: 'Extra Tall', description: '320px - For complex dashboards' }
];

export function WidgetConfigModal({ isOpen, onClose, widget, onSave }: WidgetConfigModalProps) {
  const [config, setConfig] = useState<WidgetConfig | null>(null);
  const [activeTab, setActiveTab] = useState('general');

  useEffect(() => {
    if (widget) {
      setConfig({ ...widget });
    }
  }, [widget]);

  if (!config) return null;

  const handleSave = () => {
    if (config) {
      onSave(config);
      onClose();
    }
  };

  const updateConfig = (updates: Partial<WidgetConfig>) => {
    setConfig(prev => prev ? { ...prev, ...updates } : null);
  };

  const updateSettings = (updates: Record<string, unknown>) => {
    setConfig(prev => prev ? {
      ...prev,
      settings: { ...prev.settings, ...updates }
    } : null);
  };

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      {/* Basic Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Basic Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="widget-title">Widget Title</Label>
            <Input
              id="widget-title"
              value={config.title}
              onChange={(e) => updateConfig({ title: e.target.value })}
              placeholder="Enter widget title"
            />
          </div>

          <div>
            <Label htmlFor="widget-size">Widget Size</Label>
            <Select value={config.size} onValueChange={(value: WidgetSize) => updateConfig({ size: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select size" />
              </SelectTrigger>
              <SelectContent>
                {SIZE_OPTIONS.map((size) => (
                  <SelectItem key={size.value} value={size.value}>
                    <div>
                      <div className="font-medium">{size.label}</div>
                      <div className="text-xs text-slate-500">{size.description}</div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="widget-height">Widget Height</Label>
            <Select value={config.height} onValueChange={(value: WidgetHeight) => updateConfig({ height: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select height" />
              </SelectTrigger>
              <SelectContent>
                {HEIGHT_OPTIONS.map((height) => (
                  <SelectItem key={height.value} value={height.value}>
                    <div>
                      <div className="font-medium">{height.label}</div>
                      <div className="text-xs text-slate-500">{height.description}</div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="widget-visible">Visible</Label>
              <p className="text-xs text-slate-500">Show this widget on dashboard</p>
            </div>
            <Switch
              id="widget-visible"
              checked={config.isVisible}
              onCheckedChange={(checked) => updateConfig({ isVisible: checked })}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderAppearanceSettings = () => (
    <div className="space-y-6">
      {/* Visual Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Palette className="w-4 h-4" />
            Appearance
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Icon Selection */}
          {config.type === 'stat-card' && (
            <div>
              <Label>Icon</Label>
              <div className="grid grid-cols-4 gap-2 mt-2">
                {Object.entries(ICON_OPTIONS).map(([key, { icon: Icon, label }]) => (
                  <button
                    key={key}
                    onClick={() => updateSettings({ icon: key })}
                    className={`p-3 rounded-lg border-2 transition-colors ${
                      config.settings.icon === key
                        ? 'border-indigo-500 bg-indigo-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <Icon className="w-5 h-5 mx-auto mb-1" />
                    <div className="text-xs">{label}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color Selection */}
          {(config.type === 'stat-card' || config.type.startsWith('chart-')) && (
            <div>
              <Label>Color Theme</Label>
              <div className="grid grid-cols-3 gap-2 mt-2">
                {COLOR_OPTIONS.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => updateSettings({ color: color.value })}
                    className={`p-3 rounded-lg border-2 transition-colors ${
                      config.settings.color === color.value
                        ? 'border-indigo-500 bg-indigo-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full mx-auto mb-1 ${color.class.split(' ')[0]}`} />
                    <div className="text-xs">{color.label}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  const renderDataSettings = () => (
    <div className="space-y-6">
      {/* Data Source Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            Data Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Stat Card Settings */}
          {config.type === 'stat-card' && (
            <>
              <div>
                <Label htmlFor="metric-path">Data Metric</Label>
                <Select 
                  value={config.settings.metric} 
                  onValueChange={(value) => updateSettings({ metric: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select metric" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="employees.total">Total Employees</SelectItem>
                    <SelectItem value="employees.active">Active Employees</SelectItem>
                    <SelectItem value="departments.total">Total Departments</SelectItem>
                    <SelectItem value="tasks.total">Total Tasks</SelectItem>
                    <SelectItem value="tasks.done">Completed Tasks</SelectItem>
                    <SelectItem value="systems.total">Total Systems</SelectItem>
                    <SelectItem value="systems.online">Online Systems</SelectItem>
                    <SelectItem value="systems.uptime">System Uptime</SelectItem>
                    <SelectItem value="performance.currentRevenue">Current Revenue</SelectItem>
                    <SelectItem value="performance.currentProfit">Current Profit</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="prefix">Prefix</Label>
                <Input
                  id="prefix"
                  value={config.settings.prefix || ''}
                  onChange={(e) => updateSettings({ prefix: e.target.value })}
                  placeholder="e.g., $, #"
                />
              </div>

              <div>
                <Label htmlFor="suffix">Suffix</Label>
                <Input
                  id="suffix"
                  value={config.settings.suffix || ''}
                  onChange={(e) => updateSettings({ suffix: e.target.value })}
                  placeholder="e.g., %, K, M"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="show-trend">Show Trend</Label>
                  <p className="text-xs text-slate-500">Display trend indicator</p>
                </div>
                <Switch
                  id="show-trend"
                  checked={config.settings.showTrend}
                  onCheckedChange={(checked) => updateSettings({ showTrend: checked })}
                />
              </div>

              {config.settings.showTrend && (
                <div>
                  <Label htmlFor="trend-value">Trend Value</Label>
                  <Input
                    id="trend-value"
                    value={config.settings.trendValue || ''}
                    onChange={(e) => updateSettings({ trendValue: e.target.value })}
                    placeholder="e.g., +5.2%, -2.1%, Stable"
                  />
                </div>
              )}
            </>
          )}

          {/* Chart Settings */}
          {config.type.startsWith('chart-') && (
            <>
              <div>
                <Label htmlFor="data-source">Data Source</Label>
                <Select 
                  value={config.settings.dataSource} 
                  onValueChange={(value) => updateSettings({ dataSource: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select data source" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="performance">Performance Data</SelectItem>
                    <SelectItem value="departments">Departments Data</SelectItem>
                    <SelectItem value="employees">Employees Data</SelectItem>
                    <SelectItem value="tasks">Tasks Data</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="chart-metric">Chart Metric</Label>
                <Select 
                  value={config.settings.metric} 
                  onValueChange={(value) => updateSettings({ metric: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select metric" />
                  </SelectTrigger>
                  <SelectContent>
                    {config.settings.dataSource === 'performance' && (
                      <>
                        <SelectItem value="revenue">Revenue</SelectItem>
                        <SelectItem value="profit">Profit</SelectItem>
                        <SelectItem value="users">Users</SelectItem>
                      </>
                    )}
                    {config.settings.dataSource === 'departments' && (
                      <>
                        <SelectItem value="employeeCount">Employee Count</SelectItem>
                        <SelectItem value="budget">Budget</SelectItem>
                        <SelectItem value="efficiency">Efficiency</SelectItem>
                      </>
                    )}
                  </SelectContent>
                </Select>
              </div>

              {config.type === 'chart-area' && (
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="show-grid">Show Grid</Label>
                    <p className="text-xs text-slate-500">Display chart grid lines</p>
                  </div>
                  <Switch
                    id="show-grid"
                    checked={config.settings.showGrid}
                    onCheckedChange={(checked) => updateSettings({ showGrid: checked })}
                  />
                </div>
              )}

              {config.type === 'chart-pie' && (
                <>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="show-labels">Show Labels</Label>
                      <p className="text-xs text-slate-500">Display percentage labels</p>
                    </div>
                    <Switch
                      id="show-labels"
                      checked={config.settings.showLabels}
                      onCheckedChange={(checked) => updateSettings({ showLabels: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="show-legend">Show Legend</Label>
                      <p className="text-xs text-slate-500">Display chart legend</p>
                    </div>
                    <Switch
                      id="show-legend"
                      checked={config.settings.showLegend}
                      onCheckedChange={(checked) => updateSettings({ showLegend: checked })}
                    />
                  </div>
                </>
              )}
            </>
          )}

          {/* Task List Settings */}
          {config.type === 'task-list' && (
            <>
              <div>
                <Label htmlFor="task-limit">Number of Tasks</Label>
                <Input
                  id="task-limit"
                  type="number"
                  min="1"
                  max="20"
                  value={config.settings.limit || 5}
                  onChange={(e) => updateSettings({ limit: parseInt(e.target.value) || 5 })}
                />
              </div>

              <div>
                <Label htmlFor="task-status">Status Filter</Label>
                <Select 
                  value={config.settings.status} 
                  onValueChange={(value) => updateSettings({ status: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Tasks</SelectItem>
                    <SelectItem value="todo">To Do</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="review">In Review</SelectItem>
                    <SelectItem value="done">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="task-priority">Priority Filter</Label>
                <Select 
                  value={config.settings.priority} 
                  onValueChange={(value) => updateSettings({ priority: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priorities</SelectItem>
                    <SelectItem value="high">High Priority</SelectItem>
                    <SelectItem value="medium">Medium Priority</SelectItem>
                    <SelectItem value="low">Low Priority</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="show-assignee">Show Assignee</Label>
                  <p className="text-xs text-slate-500">Display task assignee info</p>
                </div>
                <Switch
                  id="show-assignee"
                  checked={config.settings.showAssignee}
                  onCheckedChange={(checked) => updateSettings({ showAssignee: checked })}
                />
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );

  const renderPreview = () => {
    const widgetType = WIDGET_TYPES[config.type];

    return (
      <div className="space-y-6">
        {/* Live Preview */}
        <WidgetPreview widget={config} />

        {/* Configuration Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Configuration Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Type:</span>
                <Badge variant="outline">{widgetType?.name}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Size:</span>
                <span>{config.size}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Height:</span>
                <span>{config.height}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Visible:</span>
                <span>{config.isVisible ? 'Yes' : 'No'}</span>
              </div>
              {config.settings.metric && (
                <div className="flex justify-between">
                  <span className="text-slate-600">Metric:</span>
                  <span className="text-xs">{config.settings.metric}</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sliders className="w-5 h-5" />
            Configure Widget: {config.title}
          </DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="appearance">Appearance</TabsTrigger>
            <TabsTrigger value="data">Data</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="mt-6">
            {renderGeneralSettings()}
          </TabsContent>

          <TabsContent value="appearance" className="mt-6">
            {renderAppearanceSettings()}
          </TabsContent>

          <TabsContent value="data" className="mt-6">
            {renderDataSettings()}
          </TabsContent>

          <TabsContent value="preview" className="mt-6">
            {renderPreview()}
          </TabsContent>
        </Tabs>

        <DialogFooter className="mt-6">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Configuration
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

