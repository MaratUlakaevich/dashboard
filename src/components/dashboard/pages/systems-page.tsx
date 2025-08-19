"use client";

import React from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Server, 
  Monitor, 
  Database, 
  Shield,
  Cloud,
  Activity,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Cpu,
  HardDrive,
  MemoryStick,
  Wifi,
  Plus,
  RefreshCw,
  Settings
} from "lucide-react";

import { systems, getStats } from '@/lib/mockData';

const stats = getStats();

const getSystemIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case 'server': return Server;
    case 'database': return Database;
    case 'gateway': return Shield;
    case 'load balancer': return Cloud;
    case 'cache': return HardDrive;
    case 'monitoring': return Monitor;
    default: return Server;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'online': return { bg: 'bg-green-100', text: 'text-green-600', border: 'border-green-200' };
    case 'warning': return { bg: 'bg-yellow-100', text: 'text-yellow-600', border: 'border-yellow-200' };
    case 'offline': return { bg: 'bg-red-100', text: 'text-red-600', border: 'border-red-200' };
    default: return { bg: 'bg-gray-100', text: 'text-gray-600', border: 'border-gray-200' };
  }
};

export function SystemsPage() {
  return (
    <div className="space-y-8">
      {/* System Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <Badge className="bg-green-100 text-green-800 border-0">Online</Badge>
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-800">{stats.systems.online}</h3>
            <p className="text-sm text-slate-600">Systems Online</p>
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-green-500" />
              <span className="text-sm font-medium text-green-600">Running Smoothly</span>
            </div>
          </div>
        </div>

        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-2xl flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-yellow-600" />
            </div>
            <Badge className="bg-yellow-100 text-yellow-800 border-0">Warning</Badge>
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-800">{stats.systems.warning}</h3>
            <p className="text-sm text-slate-600">Systems Warning</p>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-yellow-500" />
              <span className="text-sm font-medium text-yellow-600">Needs Attention</span>
            </div>
          </div>
        </div>

        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
            <Badge className="bg-red-100 text-red-800 border-0">Offline</Badge>
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-800">{stats.systems.offline}</h3>
            <p className="text-sm text-slate-600">Systems Offline</p>
            <div className="flex items-center gap-2">
              <XCircle className="w-4 h-4 text-red-500" />
              <span className="text-sm font-medium text-red-600">Immediate Action</span>
            </div>
          </div>
        </div>

        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-blue-600" />
            </div>
            <Badge className="creative-badge">Uptime</Badge>
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-800">{stats.systems.uptime}%</h3>
            <p className="text-sm text-slate-600">Average Uptime</p>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-blue-500" />
              <span className="text-sm font-medium text-blue-600">Excellent</span>
            </div>
          </div>
        </div>
      </div>

      {/* System Actions */}
      <div className="creative-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">System Monitoring</h2>
            <p className="text-slate-600">Monitor and manage your infrastructure</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            <Button size="sm" className="bg-indigo-600 text-slate-100 hover:bg-indigo-700">
              <Plus className="w-4 h-4 mr-2" />
              Add System
            </Button>
          </div>
        </div>
      </div>

      {/* Systems Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {systems.map((system) => {
          const IconComponent = getSystemIcon(system.type);
          const statusColors = getStatusColor(system.status);
          
          return (
            <div key={system.id} className="creative-card p-8 group hover:scale-105 transition-transform">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 rounded-3xl flex items-center justify-center shadow-lg ${statusColors.bg}`}>
                    <IconComponent className={`w-8 h-8 ${statusColors.text}`} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-800">{system.name}</h3>
                    <p className="text-slate-600">{system.type} • {system.location}</p>
                  </div>
                </div>
                <Badge className={`${statusColors.bg} ${statusColors.text} border-0 capitalize`}>
                  {system.status}
                </Badge>
              </div>

              {/* Uptime and Last Check */}
              <div className="flex items-center justify-between mb-6 p-4 bg-slate-50 rounded-xl">
                <div className="text-center">
                  <p className="text-2xl font-bold text-slate-800">{system.uptime}%</p>
                  <p className="text-sm text-slate-600">Uptime</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-slate-800">{system.lastCheck}</p>
                  <p className="text-sm text-slate-600">Last Check</p>
                </div>
              </div>

              {/* Resource Usage */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-slate-600" />
                    <span className="text-sm font-medium text-slate-700">CPU Usage</span>
                  </div>
                  <span className="text-sm font-bold text-slate-800">{system.cpu}%</span>
                </div>
                <Progress 
                  value={system.cpu} 
                  className={`h-2 ${system.cpu > 80 ? 'bg-red-100' : system.cpu > 60 ? 'bg-yellow-100' : 'bg-green-100'}`}
                />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MemoryStick className="w-4 h-4 text-slate-600" />
                    <span className="text-sm font-medium text-slate-700">Memory Usage</span>
                  </div>
                  <span className="text-sm font-bold text-slate-800">{system.memory}%</span>
                </div>
                <Progress 
                  value={system.memory} 
                  className={`h-2 ${system.memory > 80 ? 'bg-red-100' : system.memory > 60 ? 'bg-yellow-100' : 'bg-green-100'}`}
                />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <HardDrive className="w-4 h-4 text-slate-600" />
                    <span className="text-sm font-medium text-slate-700">Disk Usage</span>
                  </div>
                  <span className="text-sm font-bold text-slate-800">{system.disk}%</span>
                </div>
                <Progress 
                  value={system.disk} 
                  className={`h-2 ${system.disk > 80 ? 'bg-red-100' : system.disk > 60 ? 'bg-yellow-100' : 'bg-green-100'}`}
                />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Wifi className="w-4 h-4 text-slate-600" />
                    <span className="text-sm font-medium text-slate-700">Network Usage</span>
                  </div>
                  <span className="text-sm font-bold text-slate-800">{system.network}%</span>
                </div>
                <Progress 
                  value={system.network} 
                  className={`h-2 ${system.network > 80 ? 'bg-red-100' : system.network > 60 ? 'bg-yellow-100' : 'bg-green-100'}`}
                />
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" className="flex-1">
                  <Settings className="w-4 h-4 mr-2" />
                  Configure
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Monitor className="w-4 h-4 mr-2" />
                  Monitor
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
} 