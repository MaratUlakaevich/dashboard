"use client";

import React, { useState, useCallback } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Edit3, Eye, Save } from "lucide-react";

interface SimpleWidget {
  id: string;
  title: string;
  content: string;
  color: string;
}

const initialWidgets: SimpleWidget[] = [
  { id: '1', title: 'Widget 1', content: 'Content 1', color: 'bg-red-100' },
  { id: '2', title: 'Widget 2', content: 'Content 2', color: 'bg-blue-100' },
  { id: '3', title: 'Widget 3', content: 'Content 3', color: 'bg-green-100' },
  { id: '4', title: 'Widget 4', content: 'Content 4', color: 'bg-yellow-100' },
  { id: '5', title: 'Widget 5', content: 'Content 5', color: 'bg-purple-100' },
  { id: '6', title: 'Widget 6', content: 'Content 6', color: 'bg-pink-100' }
];

export function SimpleDragDashboard() {
  const [widgets, setWidgets] = useState<SimpleWidget[]>(initialWidgets);
  const [isEditMode, setIsEditMode] = useState(false);
  const [draggedId, setDraggedId] = useState<string | null>(null);

  const handleDragStart = useCallback((e: React.DragEvent, id: string) => {
    console.log('🚀 Drag start:', id);
    setDraggedId(id);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', id);
  }, []);

  const handleDragEnd = useCallback(() => {
    console.log('🏁 Drag end');
    setDraggedId(null);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  const handleDrop = useCallback((e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    
    const draggedWidgetId = e.dataTransfer.getData('text/plain');
    console.log('📍 Drop:', { draggedWidgetId, dropIndex });
    
    if (!draggedWidgetId) return;

    setWidgets(prev => {
      const draggedIndex = prev.findIndex(w => w.id === draggedWidgetId);
      
      if (draggedIndex === -1 || draggedIndex === dropIndex) {
        return prev;
      }

      const newWidgets = [...prev];
      const [draggedItem] = newWidgets.splice(draggedIndex, 1);
      newWidgets.splice(dropIndex, 0, draggedItem);
      
      console.log('✅ New order:', newWidgets.map((w, i) => `${i}: ${w.title}`));
      return newWidgets;
    });

    setDraggedId(null);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Simple Drag Dashboard</h1>
          <p className="text-gray-600">Test drag & drop functionality</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={isEditMode ? "default" : "outline"}
            onClick={() => setIsEditMode(!isEditMode)}
            className="gap-2"
          >
            {isEditMode ? <Eye className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
            {isEditMode ? 'View' : 'Edit'}
          </Button>
          {isEditMode && (
            <Button className="gap-2">
              <Save className="w-4 h-4" />
              Save
            </Button>
          )}
        </div>
      </div>

      {/* Debug Info */}
      {isEditMode && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h3 className="font-bold mb-2">Debug Info:</h3>
          <p>Edit Mode: {isEditMode ? 'ON' : 'OFF'}</p>
          <p>Dragged ID: {draggedId || 'None'}</p>
          <p>Widget Order: {widgets.map(w => w.title).join(' → ')}</p>
        </div>
      )}

      {/* Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {widgets.map((widget, index) => (
          <Card
            key={widget.id}
            draggable={isEditMode}
            onDragStart={(e) => handleDragStart(e, widget.id)}
            onDragEnd={handleDragEnd}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, index)}
            className={`
              transition-all duration-200
              ${widget.color}
              ${isEditMode ? 'cursor-move hover:shadow-lg' : ''}
              ${draggedId === widget.id ? 'opacity-50 scale-95' : ''}
              ${isEditMode ? 'border-2 border-dashed border-gray-300' : ''}
            `}
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                {isEditMode && (
                  <span className="text-xs bg-gray-200 px-2 py-1 rounded">
                    #{index + 1}
                  </span>
                )}
                {widget.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">{widget.content}</p>
              <p className="text-xs text-gray-400 mt-2">ID: {widget.id}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
