"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart3, 
  Users, 
  Activity, 
  DollarSign,
  Building2,
  Server,
  CheckSquare
} from 'lucide-react';

interface HeightExampleProps {
  title: string;
  description: string;
  className: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  color: string;
  height: string;
}

const HeightExample: React.FC<HeightExampleProps> = ({ 
  title, 
  description, 
  className, 
  icon: Icon, 
  color, 
  height 
}) => (
  <Card className={`${className} transition-all duration-300 hover:shadow-lg`}>
    <CardHeader className="pb-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-lg ${color}`}>
            <Icon className="w-4 h-4 text-white" />
          </div>
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
        </div>
        <Badge variant="outline" className="text-xs">
          {height}
        </Badge>
      </div>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-slate-600 mb-4">{description}</p>
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-slate-500">Value:</span>
          <span className="font-medium">1,234</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-500">Change:</span>
          <span className="text-green-600">+12.5%</span>
        </div>
      </div>
    </CardContent>
  </Card>
);

export function HeightExamples() {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold mb-4">System of widget sizes</h3>
        <p className="text-slate-600 mb-6">
          The system is based on CSS Grid with clear separation into columns and rows.
        </p>
      </div>

      {/* Approach 1: New system of sizes (columns x rows) */}
      <div>
        <h4 className="text-md font-medium mb-3">1. New system of sizes (columns x rows)</h4>
        <div className="grid grid-cols-4 gap-4 mb-6" style={{ gridAutoRows: '8rem' }}>
          <HeightExample
            title="Small + Compact"
            description="1 column x 1 row"
            className="col-span-1 row-span-1"
            icon={Users}
            color="bg-blue-500"
            height="1x1"
          />
          <HeightExample
            title="Medium + Normal"
            description="2 columns x 2 rows"
            className="col-span-2 row-span-2"
            icon={BarChart3}
            color="bg-green-500"
            height="2x2"
          />
          <HeightExample
            title="Small + Compact"
            description="1 column x 1 row"
            className="col-span-1 row-span-1"
            icon={Activity}
            color="bg-purple-500"
            height="1x1"
          />
          <HeightExample
            title="Large + Tall"
            description="3 columns x 3 rows"
            className="col-span-3 row-span-3"
            icon={DollarSign}
            color="bg-yellow-500"
            height="3x3"
          />
        </div>
      </div>

      {/* Approach 2: Flexbox with align-items: flex-start */}
      <div>
        <h4 className="text-md font-medium mb-3">2. Flexbox with align-items: flex-start</h4>
        <div className="flex flex-wrap gap-4 mb-6">
          <HeightExample
            title="Compact"
            description="Compact widget"
            className="widget-height-compact flex-basis-[calc(25%-0.75rem)]"
            icon={Building2}
            color="bg-indigo-500"
            height="128px"
          />
          <HeightExample
            title="Tall Chart"
            description="Tall chart"
            className="widget-height-tall flex-basis-[calc(25%-0.75rem)]"
            icon={BarChart3}
            color="bg-emerald-500"
            height="256px"
          />
          <HeightExample
            title="Normal"
            description="Normal height"
            className="widget-height-normal flex-basis-[calc(25%-0.75rem)]"
            icon={Server}
            color="bg-rose-500"
            height="192px"
          />
          <HeightExample
            title="Extra Tall"
            description="Very tall"
            className="widget-height-extra-tall flex-basis-[calc(25%-0.75rem)]"
            icon={CheckSquare}
            color="bg-amber-500"
            height="320px"
          />
        </div>
      </div>

      {/* Approach 3: Masonry Layout */}
      <div>
        <h4 className="text-md font-medium mb-3">3. Masonry Layout (masonry layout)</h4>
        <div className="widget-grid mb-6">
          <HeightExample
            title="Metric 1"
            description="Short metric"
            className="widget-height-compact flex-basis-[calc(25%-1.125rem)]"
            icon={Users}
            color="bg-blue-500"
            height="128px"
          />
          <HeightExample
            title="Chart Widget"
            description="Tall chart with data"
            className="widget-height-tall flex-basis-[calc(50%-0.75rem)]"
            icon={BarChart3}
            color="bg-green-500"
            height="256px"
          />
          <HeightExample
            title="Status"
            description="System status"
            className="widget-height-normal flex-basis-[calc(25%-1.125rem)]"
            icon={Activity}
            color="bg-purple-500"
            height="192px"
          />
          <HeightExample
            title="Complex Dashboard"
            description="Complex widget with many data"
            className="widget-height-extra-tall flex-basis-[calc(100%-0rem)]"
            icon={DollarSign}
            color="bg-yellow-500"
            height="320px"
          />
        </div>
      </div>

      {/* Approach 4: CSS Columns */}
      <div>
        <h4 className="text-md font-medium mb-3">4. CSS Columns (columns)</h4>
        <div className="columns-4 gap-4 mb-6">
          <HeightExample
            title="Column 1"
            description="Widget in column"
            className="widget-height-compact break-inside-avoid mb-4"
            icon={Building2}
            color="bg-indigo-500"
            height="128px"
          />
          <HeightExample
            title="Column 2"
            description="Tall widget"
            className="widget-height-tall break-inside-avoid mb-4"
            icon={BarChart3}
            color="bg-emerald-500"
            height="256px"
          />
          <HeightExample
            title="Column 3"
            description="Normal widget"
            className="widget-height-normal break-inside-avoid mb-4"
            icon={Server}
            color="bg-rose-500"
            height="192px"
          />
          <HeightExample
            title="Column 4"
            description="Very tall"
            className="widget-height-extra-tall break-inside-avoid mb-4"
            icon={CheckSquare}
            color="bg-amber-500"
            height="320px"
          />
        </div>
      </div>

      <div className="bg-slate-50 p-4 rounded-lg">
        <h4 className="font-medium mb-2">System of sizes:</h4>
        <ul className="text-sm text-slate-600 space-y-1">
          <li>• <strong>Small:</strong> 1 column - for metrics and statistics</li>
          <li>• <strong>Medium:</strong> 2 columns - for lists and charts</li>
          <li>• <strong>Large:</strong> 3 columns - for detailed widgets</li>
          <li>• <strong>Extra Large:</strong> 4 columns - on the entire width</li>
        </ul>
        <h4 className="font-medium mb-2 mt-4">System of heights:</h4>
        <ul className="text-sm text-slate-600 space-y-1">
          <li>• <strong>Compact:</strong> 1 row (128px) - compact height</li>
          <li>• <strong>Normal:</strong> 2 rows (256px + 24px отступ) - normal height</li>
          <li>• <strong>Tall:</strong> 3 rows (384px + 48px отступы) - tall for charts</li>
          <li>• <strong>Extra Tall:</strong> 4 rows (512px + 72px отступы) - very tall</li>
        </ul>
      </div>
    </div>
  );
}
