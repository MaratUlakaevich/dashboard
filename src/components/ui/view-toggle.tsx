"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { LayoutGrid, List, Table, Calendar, BarChart3, Kanban } from "lucide-react";

export type ViewType = "table" | "cards" | "list" | "board" | "calendar" | "chart";

interface ViewOption {
  type: ViewType;
  label: string;
  icon: React.ElementType;
}

interface ViewToggleProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  availableViews: ViewType[];
  className?: string;
}

const viewOptions: Record<ViewType, ViewOption> = {
  table: { type: "table", label: "Table", icon: Table },
  cards: { type: "cards", label: "Cards", icon: LayoutGrid },
  list: { type: "list", label: "List", icon: List },
  board: { type: "board", label: "Board", icon: Kanban },
  calendar: { type: "calendar", label: "Calendar", icon: Calendar },
  chart: { type: "chart", label: "Chart", icon: BarChart3 },
};

export function ViewToggle({ currentView, onViewChange, availableViews, className }: ViewToggleProps) {
  return (
    <div className={cn("flex items-center gap-1 bg-slate-800/50 rounded-lg p-1", className)}>
      {availableViews.map((viewType) => {
        const option = viewOptions[viewType];
        const Icon = option.icon;
        const isActive = currentView === viewType;

        return (
          <Button
            key={viewType}
            variant={isActive ? "default" : "ghost"}
            size="sm"
            onClick={() => onViewChange(viewType)}
            className={cn(
              "h-8 px-3 text-xs transition-all",
              isActive 
                ? "bg-blue-600 text-white shadow-sm" 
                : "text-slate-300 hover:text-white hover:bg-slate-700/50"
            )}
          >
            <Icon className="w-4 h-4 mr-1" />
            {option.label}
          </Button>
        );
      })}
    </div>
  );
} 