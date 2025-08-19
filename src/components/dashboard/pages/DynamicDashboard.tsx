"use client";

import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Settings, 
  Plus, 
  Eye, 
  EyeOff,
  RotateCcw,
  Save,
  Edit3
} from "lucide-react";
import { 
  WidgetConfig, 
  DEFAULT_DASHBOARD_CONFIG,
  updateWidgetConfig,
  addWidget,
  removeWidget,
  generateWidgetId,
  WIDGET_TYPES,
  saveWidgetConfiguration,
  loadWidgetConfiguration,
  resetWidgetConfiguration
} from '@/lib/widgetConfig';
import { WidgetRenderer } from '@/components/dashboard/widgets/WidgetRenderer';
import { WidgetConfigModal } from '@/components/dashboard/widgets/WidgetConfigModal';

import { cn } from '@/lib/utils';

export function DynamicDashboard() {
  const [widgets, setWidgets] = useState<WidgetConfig[]>(DEFAULT_DASHBOARD_CONFIG);
  const [isEditMode, setIsEditMode] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [draggedWidget, setDraggedWidget] = useState<string | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [configModalOpen, setConfigModalOpen] = useState(false);
  const [editingWidget, setEditingWidget] = useState<WidgetConfig | null>(null);

  // Loading configuration from localStorage on mount
  useEffect(() => {
    const loadedConfig = loadWidgetConfiguration();
    console.log('Loaded configuration from localStorage:', loadedConfig.map((w: WidgetConfig, i: number) => ({ id: w.id, title: w.title, index: i })));
    setWidgets(loadedConfig);
  }, []);

  // Debug: Log widget order changes
  useEffect(() => {
    console.log('Current widget order:', widgets.map((w, i) => ({ id: w.id, title: w.title, index: i })));
  }, [widgets]);

  // Saving configuration
  const saveConfiguration = () => {
    saveWidgetConfiguration(widgets);
    setHasChanges(false);
    console.log('Configuration saved:', widgets.map((w, i) => ({ 
      id: w.id, 
      title: w.title, 
      order: i,
      position: w.position 
    })));
  };

  // Reset to default configuration
  const resetToDefault = () => {
    const defaultConfig = resetWidgetConfiguration();
    setWidgets(defaultConfig);
    setHasChanges(false);
  };

  // Widget handlers
  const handleEditWidget = (id: string) => {
    const widget = widgets.find(w => w.id === id);
    if (widget) {
      setEditingWidget(widget);
      setConfigModalOpen(true);
    }
  };

  const handleSaveWidgetConfig = (updatedWidget: WidgetConfig) => {
    const updatedWidgets = updateWidgetConfig(updatedWidget.id, updatedWidget, widgets);
    setWidgets(updatedWidgets);
    setEditingWidget(null);
    
    // Auto-save to localStorage
    saveWidgetConfiguration(updatedWidgets);
    console.log('Widget configuration updated and saved:', {
      id: updatedWidget.id,
      title: updatedWidget.title,
      settings: updatedWidget.settings
    });
  };

  const handleCloseConfigModal = () => {
    setConfigModalOpen(false);
    setEditingWidget(null);
  };

  const handleDeleteWidget = (id: string) => {
    setWidgets(prev => removeWidget(id, prev));
    setHasChanges(true);
  };

  const handleToggleVisibility = (id: string) => {
    setWidgets(prev => 
      updateWidgetConfig(id, { 
        isVisible: !prev.find(w => w.id === id)?.isVisible 
      }, prev)
    );
    setHasChanges(true);
  };

  // Adding a new widget
  const handleAddWidget = (type: keyof typeof WIDGET_TYPES) => {
    const widgetType = WIDGET_TYPES[type];
    const newWidget: WidgetConfig = {
      id: generateWidgetId(type),
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      type: type as any,
      title: widgetType.name,
      size: widgetType.defaultSize,
      height: 'normal',
      position: { x: 0, y: 0 }, // Will be automatically placed
      dataSource: (widgetType.settings as { dataSource?: string }).dataSource || 'default',
      settings: widgetType.settings,
      isVisible: true
    };
    
    setWidgets(prev => addWidget(newWidget, prev));
    setHasChanges(true);
  };

  // Drag & Drop handlers
  const handleDragStart = (e: React.DragEvent, widgetId: string) => {
    if (!isEditMode) {
      e.preventDefault();
      return;
    }
    
    console.log('Drag started for widget:', widgetId);
    setDraggedWidget(widgetId);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', widgetId);
  };

  const handleDragEnd = () => {
    console.log('Drag ended');
    setDraggedWidget(null);
    setDragOverIndex(null);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    if (!isEditMode || !draggedWidget) return;
    
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    
    if (dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    // Only clear if we're leaving the container, not a child
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setDragOverIndex(null);
    }
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isEditMode || !draggedWidget) return;
    
    const draggedWidgetId = e.dataTransfer.getData('text/plain');
    console.log('Drop event:', { draggedWidgetId, dropIndex, draggedWidget });
    
    if (!draggedWidgetId || draggedWidgetId !== draggedWidget) return;

    const draggedIndex = widgets.findIndex(w => w.id === draggedWidgetId);
    console.log('Found dragged index:', draggedIndex);
    
    if (draggedIndex === -1 || draggedIndex === dropIndex) {
      setDraggedWidget(null);
      setDragOverIndex(null);
      return;
    }

    // Create new array with reordered widgets
    const newWidgets = [...widgets];
    const [draggedItem] = newWidgets.splice(draggedIndex, 1);
    newWidgets.splice(dropIndex, 0, draggedItem);

    console.log('New widget order:', newWidgets.map((w, i) => ({ id: w.id, title: w.title, newIndex: i })));

    // Update state immediately
    setWidgets(newWidgets);
    setHasChanges(true);
    setDraggedWidget(null);
    setDragOverIndex(null);
    
    // Auto-save to localStorage after drag & drop
    saveWidgetConfiguration(newWidgets);
    console.log('Widgets reordered and saved automatically');
  };

  // Counting widget statistics
  const visibleWidgets = widgets.filter(w => w.isVisible);
  const hiddenWidgets = widgets.filter(w => !w.isVisible);

  return (
    <div className="space-y-6">
      {/* Dashboard Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-600">
            {visibleWidgets.length} widgets active
            {hiddenWidgets.length > 0 && `, ${hiddenWidgets.length} hidden`}
          </p>
        </div>
        
        {/* Dashboard Controls */}
        <div className="flex items-center gap-3 text-primary-foreground">
          {/* Edit Mode Toggle */}
          <Button
            variant={isEditMode ? "default" : "outline"}
            size="sm"
            onClick={() => setIsEditMode(!isEditMode)}
            className="gap-2"
          >
            {isEditMode ? <Eye className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
            {isEditMode ? 'View' : 'Edit'}
          </Button>

          {/* Add Widget Menu */}
          {isEditMode && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-600">Add:</span>
              <div className="flex flex-wrap gap-1">
                {Object.entries(WIDGET_TYPES).slice(0, 4).map(([type, config]) => (
                  <Button
                    key={type}
                    variant="outline"
                    size="sm"
                    onClick={() => handleAddWidget(type as keyof typeof WIDGET_TYPES)}
                    className="text-xs px-2 py-1 h-auto hover:bg-primary-foreground hover:text-primary"
                  >
                    <config.icon className="w-3 h-3 mr-1" />
                    {config.name}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Save/Reset Controls */}
          {hasChanges && (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={resetToDefault}
                className="gap-2 text-orange-600 border-orange-200 hover:bg-orange-50"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </Button>
              
              <Button
                size="sm"
                onClick={saveConfiguration}
                className="gap-2 bg-green-600 hover:bg-green-700"
              >
                <Save className="w-4 h-4" />
                Save
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Edit Mode Notice */}
      {isEditMode && (
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Settings className="w-5 h-5 text-indigo-600" />
            <div>
              <h3 className="font-medium text-indigo-900">Editing mode active</h3>
              <p className="text-sm text-indigo-700">
                You can drag widgets to reorder them, change their settings and manage visibility.
                Hover over the widget to display control elements.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Widgets Grid - Masonry Layout */}
      <div className={cn(
        "widget-grid transition-all duration-300"
      )}>
        {widgets.map((widget, index) => (
          <div
            key={widget.id} // Use stable key
            draggable={isEditMode}
            onDragStart={(e) => handleDragStart(e, widget.id)}
            onDragEnd={handleDragEnd}
            onDragOver={(e) => handleDragOver(e, index)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, index)}
            className={cn(
              "transition-all duration-300 ease-in-out",
                              // Widget sizes using flex-basis instead of grid
                widget.size === 'small' && "flex-basis-[calc(25%-1.125rem)] min-w-[300px]",
                widget.size === 'medium' && "flex-basis-[calc(50%-0.75rem)] min-w-[350px]",
                widget.size === 'large' && "flex-basis-[calc(50%-0.75rem)] min-w-[400px]",
                widget.size === 'extra-large' && "flex-basis-[calc(100%-0rem)] min-w-[500px]",
                // Widget heights using CSS classes
                `widget-height-${widget.height}`,
              isEditMode && "cursor-move hover:shadow-lg",
              draggedWidget === widget.id && "opacity-30 scale-95 z-50",
              dragOverIndex === index && "transform scale-102 ring-2 ring-indigo-400 shadow-xl",
              draggedWidget && draggedWidget !== widget.id && "opacity-70"
            )}
            data-widget-index={index}
          >
            <WidgetRenderer
              config={widget}
              onEdit={handleEditWidget}
              onDelete={handleDeleteWidget}
              onToggleVisibility={handleToggleVisibility}
              isEditMode={isEditMode}
              isDragging={draggedWidget === widget.id}
              onSave={saveConfiguration}
            />
          </div>
        ))}
      </div>

      {/* Empty State */}
      {widgets.length === 0 && (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Plus className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No widgets</h3>
          <p className="text-gray-600 mb-4">Add widgets to display data</p>
          <Button onClick={() => setIsEditMode(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Add widget
          </Button>
        </div>
      )}

      {/* Hidden Widgets Summary */}
      {hiddenWidgets.length > 0 && !isEditMode && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <EyeOff className="w-5 h-5 text-gray-500" />
              <div>
                <h3 className="font-medium text-gray-900">Hidden widgets</h3>
                <p className="text-sm text-gray-600">
                  {hiddenWidgets.length} hidden widgets
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditMode(true)}
              className="gap-2"
            >
              <Settings className="w-4 h-4" />
              Manage
            </Button>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {hiddenWidgets.map(widget => (
              <Badge key={widget.id} variant="secondary" className="text-xs">
                {widget.title}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Widget Configuration Modal */}
      <WidgetConfigModal
        isOpen={configModalOpen}
        onClose={handleCloseConfigModal}
        widget={editingWidget}
        onSave={handleSaveWidgetConfig}
      />
    </div>
  );
}