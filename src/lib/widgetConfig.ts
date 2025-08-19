import { 
  Users, 
  Building2, 
  Activity, 
  Server,
  CheckCircle,
  Clock,
  TrendingUp,
  BarChart3,
  PieChart,
} from "lucide-react";

// Widget types
export type WidgetType = 
  | 'stat-card' 
  | 'chart-area' 
  | 'chart-pie' 
  | 'chart-bar'
  | 'task-list' 
  | 'employee-list'
  | 'system-status'
  | 'recent-activity'
  | 'department-overview'
  | 'performance-metrics';

export type WidgetSize = 'small' | 'medium' | 'large' | 'extra-large';
export type WidgetHeight = 'compact' | 'normal' | 'tall' | 'extra-tall';

export interface WidgetConfig {
  id: string;
  type: WidgetType;
  title: string;
  size: WidgetSize;
  height: WidgetHeight;
  position: { x: number; y: number };
  dataSource: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  settings: Record<string, any>;
  isVisible: boolean;
}

// Widget sizes in CSS Grid (columns x rows)
export const WIDGET_SIZES = {
  small: 'col-span-1',      // 1 колонка
  medium: 'col-span-2',     // 2 колонки
  large: 'col-span-3',      // 3 колонки
  'extra-large': 'col-span-4' // 4 колонки (вся ширина)
};

// Widget heights in CSS Grid (rows)
export const WIDGET_HEIGHTS = {
  compact: 'row-span-1',      // 1 строка (128px)
  normal: 'row-span-2',       // 2 строки (256px + отступ)
  tall: 'row-span-3',         // 3 строки (384px + отступы)
  'extra-tall': 'row-span-4'  // 4 строки (512px + отступы)
};

// Available widget types with their settings
export const WIDGET_TYPES = {
  'stat-card': {
    name: 'Statistic card',
    icon: Activity,
    defaultSize: 'small' as WidgetSize,
    description: 'Shows one key metric',
    settings: {
      metric: 'employees.total',
      showTrend: true,
      color: 'blue'
    }
  },
  'chart-area': {
    name: 'Area chart',
    icon: BarChart3,
    defaultSize: 'large' as WidgetSize,
    description: 'Shows trends over time',
    settings: {
      dataSource: 'performance',
      timeRange: '30d',
      metric: 'revenue'
    }
  },
  'chart-pie': {
    name: 'Pie chart',
    icon: PieChart,
    defaultSize: 'medium' as WidgetSize,
    description: 'Shows data distribution',
    settings: {
      dataSource: 'departments',
      metric: 'employeeCount'
    }
  },
  'chart-bar': {
    name: 'Bar chart',
    icon: BarChart3,
    defaultSize: 'large' as WidgetSize,
    description: 'Comparison of values',
    settings: {
      dataSource: 'departments',
      metric: 'efficiency'
    }
  },
  'task-list': {
    name: 'Task list',
    icon: CheckCircle,
    defaultSize: 'medium' as WidgetSize,
    description: 'Shows current tasks',
    settings: {
      limit: 5,
      status: 'all',
      priority: 'all'
    }
  },
  'employee-list': {
    name: 'Employee list',
    icon: Users,
    defaultSize: 'medium' as WidgetSize,
    description: 'Shows information about employees',
    settings: {
      limit: 5,
      department: 'all',
      status: 'active'
    }
  },
  'system-status': {
    name: 'Systems status',
    icon: Server,
    defaultSize: 'medium' as WidgetSize,
    description: 'System status monitoring',
    settings: {
      showOfflineOnly: false,
      groupByType: true
    }
  },
  'recent-activity': {
    name: 'Recent activity',
    icon: Clock,
    defaultSize: 'medium' as WidgetSize,
    description: 'Latest events in the system',
    settings: {
      limit: 10,
      timeRange: '24h'
    }
  },
  'department-overview': {
    name: 'Department overview',
    icon: Building2,
    defaultSize: 'large' as WidgetSize,
    description: 'General information about departments',
    settings: {
      showBudget: true,
      showProjects: true
    }
  },
  'performance-metrics': {
    name: 'Performance metrics',
    icon: TrendingUp,
    defaultSize: 'extra-large' as WidgetSize,
    description: 'Comprehensive overview of metrics',
    settings: {
      timeRange: '30d',
      showComparison: true
    }
  }
};

// Default dashboard configuration
export const DEFAULT_DASHBOARD_CONFIG: WidgetConfig[] = [
  // Первый ряд - 4 маленьких виджета (1x1)
  {
    id: 'employees-total',
    type: 'stat-card',
    title: 'Total employees',
    size: 'small',
    height: 'compact',
    position: { x: 0, y: 0 },
    dataSource: 'employees.total',
    settings: { 
      metric: 'employees.total', 
      icon: 'Users', 
      color: 'blue',
      showTrend: true,
      trendValue: '+2.5%'
    },
    isVisible: true
  },
  {
    id: 'departments-count',
    type: 'stat-card',
    title: 'Departments',
    size: 'small',
    height: 'compact',
    position: { x: 1, y: 0 },
    dataSource: 'departments.total',
    settings: { 
      metric: 'departments.total', 
      icon: 'Building2', 
      color: 'green',
      showTrend: true,
      trendValue: 'Stable'
    },
    isVisible: true
  },
  {
    id: 'systems-uptime',
    type: 'stat-card',
    title: 'Systems uptime',
    size: 'small',
    height: 'compact',
    position: { x: 2, y: 0 },
    dataSource: 'systems.uptime',
    settings: { 
      metric: 'systems.uptime', 
      icon: 'Activity', 
      color: 'purple',
      showTrend: true,
      trendValue: '99.2%',
      suffix: '%'
    },
    isVisible: true
  },
  {
    id: 'revenue-total',
    type: 'stat-card',
    title: 'Revenue',
    size: 'small',
    height: 'compact',
    position: { x: 3, y: 0 },
    dataSource: 'performance.currentRevenue',
    settings: { 
      metric: 'performance.currentRevenue', 
      icon: 'DollarSign', 
      color: 'yellow',
      showTrend: true,
      trendValue: '+12.3%',
      prefix: '$',
      format: 'currency'
    },
    isVisible: true
  },
  
  // Второй ряд - средний виджет (2x2) + 2 маленьких (1x1)
  {
    id: 'performance-chart',
    type: 'chart-area',
    title: 'Performance chart',
    size: 'medium',
    height: 'normal',
    position: { x: 0, y: 1 },
    dataSource: 'performance',
    settings: {
      timeRange: '6m',
      metric: 'revenue',
      showGrid: true,
      color: '#6366f1'
    },
    isVisible: true
  },
  {
    id: 'departments-pie',
    type: 'chart-pie',
    title: 'Employees distribution',
    size: 'small',
    height: 'compact',
    position: { x: 2, y: 1 },
    dataSource: 'departments',
    settings: {
      metric: 'employeeCount',
      showLabels: true,
      showLegend: true
    },
    isVisible: true
  },
  {
    id: 'system-status',
    type: 'system-status',
    title: 'Systems status',
    size: 'small',
    height: 'compact',
    position: { x: 3, y: 1 },
    dataSource: 'systems',
    settings: {
      showOfflineOnly: false,
      groupByType: false,
      limit: 6
    },
    isVisible: true
  },
  
  // Третий ряд - большой виджет (3x3) - начинается после performance-chart (2 строки)
  {
    id: 'recent-tasks',
    type: 'task-list',
    title: 'Recent tasks',
    size: 'large',
    height: 'tall',
    position: { x: 0, y: 3 },
    dataSource: 'tasks',
    settings: {
      limit: 8,
      status: 'in-progress',
      showAssignee: true
    },
    isVisible: true
  },
  
  // Четвертый ряд - очень большой виджет (4x4) - начинается после recent-tasks (3 строки)
  {
    id: 'full-dashboard',
    type: 'chart-area',
    title: 'Full Dashboard Overview',
    size: 'extra-large',
    height: 'extra-tall',
    position: { x: 0, y: 6 },
    dataSource: 'performance',
    settings: {
      timeRange: '12m',
      metric: 'revenue',
      showGrid: true,
      color: '#6366f1'
    },
    isVisible: true
  }
];

// Functions for working with configuration
export const getWidgetConfig = (id: string, config: WidgetConfig[]): WidgetConfig | undefined => {
  return config.find(widget => widget.id === id);
};

export const updateWidgetConfig = (
  id: string, 
  updates: Partial<WidgetConfig> | WidgetConfig,
  config: WidgetConfig[]
): WidgetConfig[] => {
  return config.map(widget => 
    widget.id === id ? { ...widget, ...updates } : widget
  );
};

// Save configuration to localStorage
export const saveWidgetConfiguration = (config: WidgetConfig[]): void => {
  try {
    localStorage.setItem('dashboard-config', JSON.stringify(config));
    console.log('Dashboard configuration saved to localStorage');
  } catch (error) {
    console.error('Failed to save dashboard configuration:', error);
  }
};

// Load configuration from localStorage
export const loadWidgetConfiguration = (): WidgetConfig[] => {
  try {
    const saved = localStorage.getItem('dashboard-config');
    if (saved) {
      const config = JSON.parse(saved);
      console.log('Dashboard configuration loaded from localStorage');
      return config;
    }
  } catch (error) {
    console.error('Failed to load dashboard configuration:', error);
  }
  return DEFAULT_DASHBOARD_CONFIG;
};

// Reset to default configuration
export const resetWidgetConfiguration = (): WidgetConfig[] => {
  try {
    localStorage.removeItem('dashboard-config');
    console.log('Dashboard configuration reset to default');
  } catch (error) {
    console.error('Failed to reset dashboard configuration:', error);
  }
  return [...DEFAULT_DASHBOARD_CONFIG];
};

export const addWidget = (
  newWidget: WidgetConfig, 
  config: WidgetConfig[]
): WidgetConfig[] => {
  return [...config, newWidget];
};

export const removeWidget = (id: string, config: WidgetConfig[]): WidgetConfig[] => {
  return config.filter(widget => widget.id !== id);
};

// Generate unique ID for a new widget
export const generateWidgetId = (type: WidgetType): string => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substr(2, 9);
  return `${type}-${timestamp}-${random}`;
};

// Calculate next available position for a widget
export const calculateNextPosition = (
  widgets: WidgetConfig[], 
  size: WidgetSize, 
  height: WidgetHeight
): { x: number; y: number } => {
  // Find the lowest occupied position
  let maxY = 0;
  
  widgets.forEach(widget => {
    const widgetEndY = widget.position.y + getRowSpan(height);
    maxY = Math.max(maxY, widgetEndY);
  });
  
  // Try to place at the bottom
  return { x: 0, y: maxY };
};

// Helper function to get row span for height
const getRowSpan = (height: WidgetHeight): number => {
  switch (height) {
    case 'compact': return 1;
    case 'normal': return 2;
    case 'tall': return 3;
    case 'extra-tall': return 4;
    default: return 1;
  }
};