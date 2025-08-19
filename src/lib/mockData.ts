export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  position: string;
  status: "active" | "on-leave" | "inactive";
  joinDate: string;
  location: string;
  avatar: string;
  salary: number;
  skills: string[];
}

export interface Department {
  id: number;
  name: string;
  color: string;
  manager: string;
  employeeCount: number;
  budget: number;
  projects: number;
  efficiency: number;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  status: "todo" | "in-progress" | "review" | "done";
  priority: "low" | "medium" | "high";
  assigneeId: number;
  dueDate: string;
  createdAt: string;
  category: string;
  labels: string[];
}

export interface System {
  id: number;
  name: string;
  status: "online" | "warning" | "offline";
  uptime: number;
  lastCheck: string;
  type: string;
  location: string;
  cpu: number;
  memory: number;
  disk: number;
  network: number;
}

export interface SecurityEvent {
  id: number;
  type: "threat" | "warning" | "info";
  title: string;
  description: string;
  timestamp: string;
  severity: "low" | "medium" | "high" | "critical";
  status: "active" | "resolved";
  source: string;
}

export interface PerformanceData {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
  users: number;
  employeeCount: number;
}

// Departments Data
export const departments: Department[] = [
  {
    id: 1,
    name: "IT",
    color: "#3B82F6",
    manager: "John Smith",
    employeeCount: 2,
    budget: 850000,
    projects: 12,
    efficiency: 92
  },
  {
    id: 2,
    name: "Sales",
    color: "#10B981",
    manager: "Sarah Johnson",
    employeeCount: 2,
    budget: 650000,
    projects: 8,
    efficiency: 88
  },
  {
    id: 3,
    name: "Marketing",
    color: "#F59E0B",
    manager: "Michael Brown",
    employeeCount: 2,
    budget: 450000,
    projects: 15,
    efficiency: 85
  },
  {
    id: 4,
    name: "HR",
    color: "#EF4444",
    manager: "Emily Davis",
    employeeCount: 1,
    budget: 320000,
    projects: 5,
    efficiency: 90
  },
  {
    id: 5,
    name: "Finance",
    color: "#8B5CF6",
    manager: "David Wilson",
    employeeCount: 2,
    budget: 580000,
    projects: 7,
    efficiency: 94
  },
  {
    id: 6,
    name: "Operations",
    color: "#06B6D4",
    manager: "Lisa Anderson",
    employeeCount: 1,
    budget: 720000,
    projects: 10,
    efficiency: 91
  }
];

// Employees Data
export const employees: Employee[] = [
  {
    id: 1,
    name: "John Smith",
    email: "john.smith@company.com",
    department: "IT",
    position: "Senior Developer",
    status: "active",
    joinDate: "2022-01-15",
    location: "New York",
    avatar: "https://ui-avatars.com/api/?name=John+Smith&background=3B82F6&color=ffffff",
    salary: 95000,
    skills: ["React", "Node.js", "TypeScript", "AWS"]
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah.johnson@company.com",
    department: "Sales",
    position: "Sales Manager",
    status: "active",
    joinDate: "2021-03-22",
    location: "San Francisco",
    avatar: "https://ui-avatars.com/api/?name=Sarah+Johnson&background=10B981&color=ffffff",
    salary: 85000,
    skills: ["CRM", "Negotiation", "Lead Generation"]
  },
  {
    id: 3,
    name: "Michael Brown",
    email: "michael.brown@company.com",
    department: "Marketing",
    position: "Marketing Director",
    status: "active",
    joinDate: "2020-05-10",
    location: "Chicago",
    avatar: "https://ui-avatars.com/api/?name=Michael+Brown&background=F59E0B&color=ffffff",
    salary: 92000,
    skills: ["Digital Marketing", "SEO", "Analytics"]
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily.davis@company.com",
    department: "HR",
    position: "HR Manager",
    status: "on-leave",
    joinDate: "2022-08-03",
    location: "Los Angeles",
    avatar: "https://ui-avatars.com/api/?name=Emily+Davis&background=EF4444&color=ffffff",
    salary: 78000,
    skills: ["Recruitment", "Employee Relations", "Training"]
  },
  {
    id: 5,
    name: "David Wilson",
    email: "david.wilson@company.com",
    department: "Finance",
    position: "Financial Analyst",
    status: "active",
    joinDate: "2020-11-18",
    location: "Seattle",
    avatar: "https://ui-avatars.com/api/?name=David+Wilson&background=8B5CF6&color=ffffff",
    salary: 82000,
    skills: ["Financial Analysis", "Excel", "SAP"]
  },
  {
    id: 6,
    name: "Lisa Anderson",
    email: "lisa.anderson@company.com",
    department: "Operations",
    position: "Operations Manager",
    status: "active",
    joinDate: "2021-07-12",
    location: "Miami",
    avatar: "https://ui-avatars.com/api/?name=Lisa+Anderson&background=06B6D4&color=ffffff",
    salary: 88000,
    skills: ["Process Optimization", "Project Management", "Lean"]
  },
  {
    id: 7,
    name: "Robert Taylor",
    email: "robert.taylor@company.com",
    department: "IT",
    position: "DevOps Engineer",
    status: "active",
    joinDate: "2023-02-14",
    location: "Austin",
    avatar: "https://ui-avatars.com/api/?name=Robert+Taylor&background=3B82F6&color=ffffff",
    salary: 98000,
    skills: ["Docker", "Kubernetes", "CI/CD", "AWS"]
  },
  {
    id: 8,
    name: "Jessica White",
    email: "jessica.white@company.com",
    department: "Sales",
    position: "Sales Representative",
    status: "active",
    joinDate: "2023-06-01",
    location: "Denver",
    avatar: "https://ui-avatars.com/api/?name=Jessica+White&background=10B981&color=ffffff",
    salary: 65000,
    skills: ["Cold Calling", "Product Demo", "Customer Service"]
  },
  {
    id: 9,
    name: "James Miller",
    email: "james.miller@company.com",
    department: "Marketing",
    position: "Content Manager",
    status: "active",
    joinDate: "2022-09-20",
    location: "Portland",
    avatar: "https://ui-avatars.com/api/?name=James+Miller&background=F59E0B&color=ffffff",
    salary: 70000,
    skills: ["Content Creation", "Social Media", "Copywriting"]
  },
  {
    id: 10,
    name: "Amanda Garcia",
    email: "amanda.garcia@company.com",
    department: "Finance",
    position: "Accountant",
    status: "inactive",
    joinDate: "2021-12-05",
    location: "Phoenix",
    avatar: "https://ui-avatars.com/api/?name=Amanda+Garcia&background=8B5CF6&color=ffffff",
    salary: 68000,
    skills: ["Accounting", "Tax Preparation", "QuickBooks"]
  }
];

// Tasks Data
export const tasks: Task[] = [
  {
    id: 1,
    title: "Update user authentication system",
    description: "Implement OAuth 2.0 and improve security measures",
    status: "in-progress",
    priority: "high",
    assigneeId: 1,
    dueDate: "2024-01-25",
    createdAt: "2024-01-10",
    category: "Security",
    labels: ["backend", "auth", "urgent"]
  },
  {
    id: 2,
    title: "Design new dashboard UI",
    description: "Create modern and responsive dashboard interface",
    status: "review",
    priority: "medium",
    assigneeId: 9,
    dueDate: "2024-01-30",
    createdAt: "2024-01-12",
    category: "Design",
    labels: ["frontend", "ui", "design"]
  },
  {
    id: 3,
    title: "Database optimization",
    description: "Optimize queries and improve performance",
    status: "todo",
    priority: "medium",
    assigneeId: 7,
    dueDate: "2024-02-05",
    createdAt: "2024-01-15",
    category: "Backend",
    labels: ["database", "optimization"]
  },
  {
    id: 4,
    title: "Mobile app testing",
    description: "Complete testing phase for mobile application",
    status: "done",
    priority: "low",
    assigneeId: 1,
    dueDate: "2024-01-20",
    createdAt: "2024-01-08",
    category: "Testing",
    labels: ["mobile", "testing", "qa"]
  },
  {
    id: 5,
    title: "API documentation",
    description: "Update API documentation with new endpoints",
    status: "in-progress",
    priority: "medium",
    assigneeId: 1,
    dueDate: "2024-01-28",
    createdAt: "2024-01-14",
    category: "Documentation",
    labels: ["api", "docs"]
  },
  {
    id: 6,
    title: "Customer feedback analysis",
    description: "Analyze customer feedback and create improvement plan",
    status: "todo",
    priority: "high",
    assigneeId: 2,
    dueDate: "2024-02-01",
    createdAt: "2024-01-16",
    category: "Analysis",
    labels: ["feedback", "analysis", "planning"]
  },
  {
    id: 7,
    title: "Marketing campaign launch",
    description: "Launch Q1 marketing campaign across all channels",
    status: "in-progress",
    priority: "high",
    assigneeId: 3,
    dueDate: "2024-01-22",
    createdAt: "2024-01-05",
    category: "Marketing",
    labels: ["campaign", "marketing", "launch"]
  },
  {
    id: 8,
    title: "Performance review system",
    description: "Implement new performance review system",
    status: "todo",
    priority: "medium",
    assigneeId: 6,
    dueDate: "2024-02-10",
    createdAt: "2024-01-18",
    category: "HR",
    labels: ["hr", "performance", "system"]
  }
];

// Systems Data
export const systems: System[] = [
  {
    id: 1,
    name: "Web Server",
    status: "online",
    uptime: 99.9,
    lastCheck: "2024-01-20 14:30:00",
    type: "Server",
    location: "US-East-1",
    cpu: 45,
    memory: 68,
    disk: 72,
    network: 34
  },
  {
    id: 2,
    name: "Database Server",
    status: "online",
    uptime: 99.8,
    lastCheck: "2024-01-20 14:30:00",
    type: "Database",
    location: "US-East-1",
    cpu: 72,
    memory: 85,
    disk: 65,
    network: 28
  },
  {
    id: 3,
    name: "API Gateway",
    status: "warning",
    uptime: 98.5,
    lastCheck: "2024-01-20 14:29:00",
    type: "Gateway",
    location: "US-West-2",
    cpu: 88,
    memory: 92,
    disk: 45,
    network: 67
  },
  {
    id: 4,
    name: "Load Balancer",
    status: "online",
    uptime: 99.7,
    lastCheck: "2024-01-20 14:30:00",
    type: "Load Balancer",
    location: "US-East-1",
    cpu: 32,
    memory: 45,
    disk: 28,
    network: 89
  },
  {
    id: 5,
    name: "Cache Server",
    status: "online",
    uptime: 99.6,
    lastCheck: "2024-01-20 14:30:00",
    type: "Cache",
    location: "US-West-2",
    cpu: 55,
    memory: 71,
    disk: 42,
    network: 23
  },
  {
    id: 6,
    name: "Monitoring System",
    status: "online",
    uptime: 99.9,
    lastCheck: "2024-01-20 14:30:00",
    type: "Monitoring",
    location: "US-East-1",
    cpu: 28,
    memory: 38,
    disk: 55,
    network: 15
  }
];

// Security Events Data
export const securityEvents: SecurityEvent[] = [
  {
    id: 1,
    type: "threat",
    title: "Suspicious Login Attempt",
    description: "Multiple failed login attempts from unusual IP address",
    timestamp: "2024-01-20 13:45:00",
    severity: "high",
    status: "active",
    source: "Authentication System"
  },
  {
    id: 2,
    type: "warning",
    title: "High CPU Usage",
    description: "Web server CPU usage above 90% for 5 minutes",
    timestamp: "2024-01-20 12:30:00",
    severity: "medium",
    status: "resolved",
    source: "Monitoring System"
  },
  {
    id: 3,
    type: "info",
    title: "System Update",
    description: "Security patches applied to all servers",
    timestamp: "2024-01-20 02:00:00",
    severity: "low",
    status: "resolved",
    source: "Update Manager"
  },
  {
    id: 4,
    type: "threat",
    title: "Malware Detection",
    description: "Potential malware detected in uploaded file",
    timestamp: "2024-01-19 16:22:00",
    severity: "critical",
    status: "resolved",
    source: "Antivirus Scanner"
  },
  {
    id: 5,
    type: "warning",
    title: "SSL Certificate Expiry",
    description: "SSL certificate expires in 30 days",
    timestamp: "2024-01-19 09:00:00",
    severity: "medium",
    status: "active",
    source: "Certificate Manager"
  }
];

// Performance Data
export const performanceData: PerformanceData[] = [
  { 
    month: 'Jan', 
    revenue: 450000, 
    expenses: 320000, 
    profit: 130000, 
    users: 28500,
    employeeCount: 8
  },
  { 
    month: 'Feb', 
    revenue: 520000, 
    expenses: 345000, 
    profit: 175000, 
    users: 32100,
    employeeCount: 9
  },
  { 
    month: 'Mar', 
    revenue: 480000, 
    expenses: 335000, 
    profit: 145000, 
    users: 31200,
    employeeCount: 9
  },
  { 
    month: 'Apr', 
    revenue: 610000, 
    expenses: 380000, 
    profit: 230000, 
    users: 38400,
    employeeCount: 10
  },
  { 
    month: 'May', 
    revenue: 580000, 
    expenses: 365000, 
    profit: 215000, 
    users: 35800,
    employeeCount: 10
  },
  { 
    month: 'Jun', 
    revenue: 670000, 
    expenses: 410000, 
    profit: 260000, 
    users: 42300,
    employeeCount: 10
  },
];

// Skills Data for Radar Chart
export const skillsData = [
  { skill: 'React', level: 85 },
  { skill: 'Node.js', level: 78 },
  { skill: 'Python', level: 92 },
  { skill: 'Design', level: 75 },
  { skill: 'DevOps', level: 68 },
  { skill: 'Testing', level: 80 },
];

// Helper Functions
export const getEmployeeById = (id: number): Employee | undefined => {
  return employees.find(emp => emp.id === id);
};

export const getDepartmentByName = (name: string): Department | undefined => {
  return departments.find(dept => dept.name === name);
};

export const getTasksByStatus = (status: Task['status']): Task[] => {
  return tasks.filter(task => task.status === status);
};

export const getSystemsByStatus = (status: System['status']): System[] => {
  return systems.filter(system => system.status === status);
};

export const getSecurityEventsBySeverity = (severity: SecurityEvent['severity']): SecurityEvent[] => {
  return securityEvents.filter(event => event.severity === severity);
};

// Summary Statistics
export const getStats = () => {
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(e => e.status === 'active').length;
  const onLeaveEmployees = employees.filter(e => e.status === 'on-leave').length;
  const inactiveEmployees = employees.filter(e => e.status === 'inactive').length;
  
  const totalTasks = tasks.length;
  const todoTasks = tasks.filter(t => t.status === 'todo').length;
  const inProgressTasks = tasks.filter(t => t.status === 'in-progress').length;
  const reviewTasks = tasks.filter(t => t.status === 'review').length;
  const doneTasks = tasks.filter(t => t.status === 'done').length;
  
  const totalSystems = systems.length;
  const onlineSystems = systems.filter(s => s.status === 'online').length;
  const warningSystems = systems.filter(s => s.status === 'warning').length;
  const offlineSystems = systems.filter(s => s.status === 'offline').length;
  
  const totalBudget = departments.reduce((sum, dept) => sum + dept.budget, 0);
  const totalProjects = departments.reduce((sum, dept) => sum + dept.projects, 0);
  const averageEfficiency = departments.reduce((sum, dept) => sum + dept.efficiency, 0) / departments.length;
  
  const currentMonthData = performanceData[performanceData.length - 1];
  
  return {
    employees: {
      total: totalEmployees,
      active: activeEmployees,
      onLeave: onLeaveEmployees,
      inactive: inactiveEmployees
    },
    tasks: {
      total: totalTasks,
      todo: todoTasks,
      inProgress: inProgressTasks,
      review: reviewTasks,
      done: doneTasks,
      completionRate: Math.round((doneTasks / totalTasks) * 100)
    },
    systems: {
      total: totalSystems,
      online: onlineSystems,
      warning: warningSystems,
      offline: offlineSystems,
      uptime: Math.round(systems.reduce((sum, sys) => sum + sys.uptime, 0) / systems.length * 100) / 100
    },
    departments: {
      total: departments.length,
      totalBudget,
      totalProjects,
      averageEfficiency: Math.round(averageEfficiency)
    },
    performance: {
      currentRevenue: currentMonthData.revenue,
      currentProfit: currentMonthData.profit,
      currentUsers: currentMonthData.users,
      profitMargin: Math.round((currentMonthData.profit / currentMonthData.revenue) * 100)
    }
  };
};

// FAQ Data
export const faqItems = [
  {
    id: 1,
    question: "How do I reset my password?",
    answer: "You can reset your password by clicking 'Forgot Password' on the login page or by contacting your system administrator."
  },
  {
    id: 2,
    question: "How do I access the analytics dashboard?",
    answer: "Navigate to the Analytics section in the sidebar. You'll need appropriate permissions to view all analytics data."
  },
  {
    id: 3,
    question: "How do I add new team members?",
    answer: "Go to the Employees section and click 'Add Employee'. Fill in the required information and assign appropriate roles."
  },
  {
    id: 4,
    question: "How do I configure system monitoring?",
    answer: "System monitoring is automatically configured. You can adjust settings in the Systems section under monitoring preferences."
  },
  {
    id: 5,
    question: "How do I view security logs?",
    answer: "Security logs are available in the Security Center. You can filter by date, severity, and event type."
  }
];

// Support Channels Data
export const supportChannels = [
  {
    id: 1,
    name: "Email Support",
    description: "Get help via email",
    contact: "support@company.com",
    icon: "Mail",
    available: "24/7"
  },
  {
    id: 2,
    name: "Live Chat",
    description: "Chat with our support team",
    contact: "Available in app",
    icon: "MessageCircle",
    available: "9 AM - 6 PM"
  },
  {
    id: 3,
    name: "Phone Support",
    description: "Call our support line",
    contact: "+1 (555) 123-4567",
    icon: "Phone",
    available: "Business hours"
  },
  {
    id: 4,
    name: "Documentation",
    description: "Browse our knowledge base",
    contact: "docs.company.com",
    icon: "Book",
    available: "Always"
  }
];

// Metrics Data for Analytics (можно переместить из analytics-page.tsx)
export const analyticsMetrics = [
  {
    title: "Total Revenue",
    value: "$2.89M",
    change: "+12.5%",
    trend: "up",
    icon: "DollarSign",
    color: "text-green-500"
  },
  {
    title: "Active Users",
    value: "42.3K",
    change: "+8.2%",
    trend: "up",
    icon: "Users",
    color: "text-blue-500"
  },
  {
    title: "Conversion Rate",
    value: "3.24%",
    change: "-0.8%",
    trend: "down",
    icon: "Target",
    color: "text-red-500"
  },
  {
    title: "Average Order",
    value: "$156.40",
    change: "+15.3%",
    trend: "up",
    icon: "Activity",
    color: "text-purple-500"
  }
]; 