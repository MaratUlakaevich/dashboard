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
        <h3 className="text-lg font-semibold mb-4">Примеры разной высоты виджетов</h3>
        <p className="text-slate-600 mb-6">
          Демонстрация различных подходов к созданию виджетов с разной высотой в одном ряду.
        </p>
      </div>

      {/* Подход 1: CSS Grid с разными row-span */}
      <div>
        <h4 className="text-md font-medium mb-3">1. CSS Grid с row-span</h4>
        <div className="grid grid-cols-4 gap-4 mb-6">
          <HeightExample
            title="Compact Widget"
            description="Короткий виджет для метрик"
            className="row-span-1"
            icon={Users}
            color="bg-blue-500"
            height="128px"
          />
          <HeightExample
            title="Tall Widget"
            description="Высокий виджет для графиков"
            className="row-span-2"
            icon={BarChart3}
            color="bg-green-500"
            height="256px"
          />
          <HeightExample
            title="Normal Widget"
            description="Обычная высота"
            className="row-span-1"
            icon={Activity}
            color="bg-purple-500"
            height="192px"
          />
          <HeightExample
            title="Extra Tall"
            description="Очень высокий виджет"
            className="row-span-3"
            icon={DollarSign}
            color="bg-yellow-500"
            height="384px"
          />
        </div>
      </div>

      {/* Подход 2: Flexbox с align-items: flex-start */}
      <div>
        <h4 className="text-md font-medium mb-3">2. Flexbox с align-items: flex-start</h4>
        <div className="flex flex-wrap gap-4 mb-6">
          <HeightExample
            title="Compact"
            description="Компактный виджет"
            className="widget-height-compact flex-basis-[calc(25%-0.75rem)]"
            icon={Building2}
            color="bg-indigo-500"
            height="128px"
          />
          <HeightExample
            title="Tall Chart"
            description="Высокий график"
            className="widget-height-tall flex-basis-[calc(25%-0.75rem)]"
            icon={BarChart3}
            color="bg-emerald-500"
            height="256px"
          />
          <HeightExample
            title="Normal"
            description="Обычная высота"
            className="widget-height-normal flex-basis-[calc(25%-0.75rem)]"
            icon={Server}
            color="bg-rose-500"
            height="192px"
          />
          <HeightExample
            title="Extra Tall"
            description="Очень высокий"
            className="widget-height-extra-tall flex-basis-[calc(25%-0.75rem)]"
            icon={CheckSquare}
            color="bg-amber-500"
            height="320px"
          />
        </div>
      </div>

      {/* Подход 3: Masonry Layout */}
      <div>
        <h4 className="text-md font-medium mb-3">3. Masonry Layout (каменная кладка)</h4>
        <div className="widget-grid mb-6">
          <HeightExample
            title="Metric 1"
            description="Короткая метрика"
            className="widget-height-compact flex-basis-[calc(25%-1.125rem)]"
            icon={Users}
            color="bg-blue-500"
            height="128px"
          />
          <HeightExample
            title="Chart Widget"
            description="Высокий график с данными"
            className="widget-height-tall flex-basis-[calc(50%-0.75rem)]"
            icon={BarChart3}
            color="bg-green-500"
            height="256px"
          />
          <HeightExample
            title="Status"
            description="Статус системы"
            className="widget-height-normal flex-basis-[calc(25%-1.125rem)]"
            icon={Activity}
            color="bg-purple-500"
            height="192px"
          />
          <HeightExample
            title="Complex Dashboard"
            description="Сложный виджет с множеством данных"
            className="widget-height-extra-tall flex-basis-[calc(100%-0rem)]"
            icon={DollarSign}
            color="bg-yellow-500"
            height="320px"
          />
        </div>
      </div>

      {/* Подход 4: CSS Columns */}
      <div>
        <h4 className="text-md font-medium mb-3">4. CSS Columns (колонки)</h4>
        <div className="columns-4 gap-4 mb-6">
          <HeightExample
            title="Column 1"
            description="Виджет в колонке"
            className="widget-height-compact break-inside-avoid mb-4"
            icon={Building2}
            color="bg-indigo-500"
            height="128px"
          />
          <HeightExample
            title="Column 2"
            description="Высокий виджет"
            className="widget-height-tall break-inside-avoid mb-4"
            icon={BarChart3}
            color="bg-emerald-500"
            height="256px"
          />
          <HeightExample
            title="Column 3"
            description="Обычный виджет"
            className="widget-height-normal break-inside-avoid mb-4"
            icon={Server}
            color="bg-rose-500"
            height="192px"
          />
          <HeightExample
            title="Column 4"
            description="Очень высокий"
            className="widget-height-extra-tall break-inside-avoid mb-4"
            icon={CheckSquare}
            color="bg-amber-500"
            height="320px"
          />
        </div>
      </div>

      <div className="bg-slate-50 p-4 rounded-lg">
        <h4 className="font-medium mb-2">Рекомендации по использованию:</h4>
        <ul className="text-sm text-slate-600 space-y-1">
          <li>• <strong>CSS Grid:</strong> Лучше для фиксированных макетов с известными размерами</li>
          <li>• <strong>Flexbox:</strong> Хорошо для адаптивных макетов с flex-basis</li>
          <li>• <strong>Masonry:</strong> Идеально для динамического контента разной высоты</li>
          <li>• <strong>CSS Columns:</strong> Подходит для текстового контента</li>
        </ul>
      </div>
    </div>
  );
}
