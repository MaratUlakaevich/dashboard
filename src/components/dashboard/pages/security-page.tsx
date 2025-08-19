"use client";

import React from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
// import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Shield, 
  AlertTriangle, 
  Eye, 
  // Lock,
  ShieldCheck,
  ShieldX,
  AlertCircle,
  CheckCircle,
  XCircle,
  Clock,
  User,
  TrendingUp,
  // TrendingDown,
  Plus,
  RefreshCw,
  Settings,
  Zap,
  Activity
} from "lucide-react";

import { securityEvents } from '@/lib/mockData';

// const stats = getStats();

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'high': return { bg: 'bg-red-100', text: 'text-red-600', border: 'border-red-200' };
    case 'medium': return { bg: 'bg-yellow-100', text: 'text-yellow-600', border: 'border-yellow-200' };
    case 'low': return { bg: 'bg-green-100', text: 'text-green-600', border: 'border-green-200' };
    default: return { bg: 'bg-gray-100', text: 'text-gray-600', border: 'border-gray-200' };
  }
};

const getEventIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case 'login attempt': return User;
    case 'malware detection': return ShieldX;
    case 'unauthorized access': return AlertTriangle;
    case 'system breach': return XCircle;
    case 'data leak': return Eye;
    case 'firewall block': return Shield;
    default: return AlertCircle;
  }
};

export function SecurityPage() {
  const recentEvents = securityEvents.slice(0, 5);
  const highSeverityEvents = securityEvents.filter(e => e.severity === 'high');
  const mediumSeverityEvents = securityEvents.filter(e => e.severity === 'medium');
  const lowSeverityEvents = securityEvents.filter(e => e.severity === 'low');

  return (
    <div className="space-y-8">
      {/* Security Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-green-600" />
            </div>
            <Badge className="bg-green-100 text-green-800 border-0">Secure</Badge>
          </div>
          <div className="space-y-2">
                         <h3 className="text-2xl font-bold text-slate-800">247</h3>
            <p className="text-sm text-slate-600">Threats Blocked</p>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-sm font-medium text-green-600">+12% this week</span>
            </div>
          </div>
        </div>

        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <Badge className="bg-red-100 text-red-800 border-0">High</Badge>
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-800">{highSeverityEvents.length}</h3>
            <p className="text-sm text-slate-600">High Severity</p>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-500" />
              <span className="text-sm font-medium text-red-600">Requires Action</span>
            </div>
          </div>
        </div>

        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-blue-600" />
            </div>
            <Badge className="creative-badge">Active</Badge>
          </div>
          <div className="space-y-2">
                         <h3 className="text-2xl font-bold text-slate-800">42</h3>
            <p className="text-sm text-slate-600">Active Sessions</p>
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-blue-500" />
              <span className="text-sm font-medium text-blue-600">Being Monitored</span>
            </div>
          </div>
        </div>

        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-purple-600" />
            </div>
            <Badge className="bg-purple-100 text-purple-800 border-0">Score</Badge>
          </div>
          <div className="space-y-2">
                         <h3 className="text-2xl font-bold text-slate-800">95</h3>
            <p className="text-sm text-slate-600">Security Score</p>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-purple-500" />
              <span className="text-sm font-medium text-purple-600">Excellent</span>
            </div>
          </div>
        </div>
      </div>

      {/* Security Actions */}
      <div className="creative-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Security Center</h2>
            <p className="text-slate-600">Monitor and manage your security posture</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            <Button size="sm" className="bg-indigo-600 text-slate-100 hover:bg-indigo-700">
              <Settings className="w-4 h-4 mr-2" />
              Configure
            </Button>
          </div>
        </div>
      </div>

      {/* Security Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Security Events */}
        <div className="creative-card p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-slate-800">Recent Security Events</h3>
            <Button variant="outline" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              View All
            </Button>
          </div>
          
          <div className="space-y-4">
            {recentEvents.map((event) => {
              const IconComponent = getEventIcon(event.type);
              const severityColors = getSeverityColor(event.severity);
              
              return (
                <div key={event.id} className="creative-card p-4 hover:bg-slate-50 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${severityColors.bg}`}>
                      <IconComponent className={`w-6 h-6 ${severityColors.text}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-slate-800">{event.type}</h4>
                        <Badge className={`${severityColors.bg} ${severityColors.text} border-0 capitalize`}>
                          {event.severity}
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-600 mb-3">{event.description}</p>
                      <div className="flex items-center gap-4 text-sm text-slate-500">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {event.timestamp}
                        </div>
                                                 <div className="flex items-center gap-1">
                           <User className="w-4 h-4" />
                           Admin
                         </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Security Metrics */}
        <div className="creative-card p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-slate-800">Security Metrics</h3>
            <Button variant="outline" size="sm">
              <Activity className="w-4 h-4 mr-2" />
              Details
            </Button>
          </div>
          
          <div className="space-y-6">
            {/* Threat Level Distribution */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-red-50 rounded-xl">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  <span className="text-sm font-medium text-red-600">High</span>
                </div>
                <p className="text-2xl font-bold text-red-800">{highSeverityEvents.length}</p>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-xl">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <AlertCircle className="w-5 h-5 text-yellow-600" />
                  <span className="text-sm font-medium text-yellow-600">Medium</span>
                </div>
                <p className="text-2xl font-bold text-yellow-800">{mediumSeverityEvents.length}</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-xl">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-green-600">Low</span>
                </div>
                <p className="text-2xl font-bold text-green-800">{lowSeverityEvents.length}</p>
              </div>
            </div>

            {/* Security Systems Status */}
            <div className="space-y-4">
              <h4 className="font-semibold text-slate-800">System Status</h4>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="font-medium text-slate-800">Firewall</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800 border-0">Active</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="font-medium text-slate-800">Antivirus</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800 border-0">Active</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="font-medium text-slate-800">Intrusion Detection</span>
                  </div>
                  <Badge className="bg-yellow-100 text-yellow-800 border-0">Warning</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="font-medium text-slate-800">Access Control</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800 border-0">Active</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 