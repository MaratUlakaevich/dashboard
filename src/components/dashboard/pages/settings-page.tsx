"use client";

import React, { useState } from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
// 
import { 
  Settings, 
  User, 
  Bell, 
  Shield, 
  Database,
  Palette,
  Globe,
  Key,
  Save,
  RefreshCw,
  Eye,
  EyeOff,
  Mail,
  Phone,
  MapPin,
  Building,
  Calendar,
  Lock
} from "lucide-react";

export function SettingsPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    desktop: true
  });

  const [profile, setProfile] = useState({
    name: "John Anderson",
    email: "john.anderson@company.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    department: "Engineering",
    role: "Senior Developer"
  });

  return (
    <div className="space-y-8">
      {/* Settings Header */}
      <div className="creative-card p-8">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-indigo-100 rounded-3xl flex items-center justify-center">
            <Settings className="w-10 h-10 text-indigo-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-800 mb-2">System Settings</h1>
            <p className="text-slate-600">Manage your account preferences and system configuration</p>
          </div>
        </div>
      </div>

      {/* Settings Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Settings Navigation */}
        <div className="space-y-4">
          <div className="creative-card p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Settings Categories</h3>
            <div className="space-y-2">
              {[
                { icon: User, label: "Profile", active: true },
                { icon: Bell, label: "Notifications", active: false },
                { icon: Shield, label: "Security", active: false },
                { icon: Palette, label: "Appearance", active: false },
                { icon: Database, label: "Data & Privacy", active: false },
                { icon: Globe, label: "Integration", active: false }
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div 
                    key={index}
                    className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors ${
                      item.active 
                        ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' 
                        : 'hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="creative-card p-6 text-primary-foreground">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start shadow">
                <RefreshCw className="w-4 h-4 mr-2" />
                Reset Preferences
              </Button>
              <Button variant="outline" className="w-full justify-start shadow">
                <Database className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <Button variant="outline" className="w-full justify-start text-red-600 border-red-200 hover:bg-red-50 shadow">
                <Shield className="w-4 h-4 mr-2" />
                Security Audit
              </Button>
            </div>
          </div>
        </div>

        {/* Main Settings Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Profile Settings */}
          <div className="creative-card p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
                  <User className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">Profile Information</h3>
                  <p className="text-sm text-slate-600">Update your personal details and contact information</p>
                </div>
              </div>
              <Badge className="creative-badge">Active</Badge>
            </div>

            {/* Profile Avatar */}
            <div className="flex items-center gap-6 mb-8">
              <Avatar className="w-20 h-20 border-4 border-white shadow-lg">
                <AvatarFallback className="text-2xl font-bold text-indigo-600 bg-indigo-100">
                  {profile.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <Button size="sm" className="mb-2">Change Avatar</Button>
                <p className="text-sm text-slate-500">Recommended: Square image, at least 400x400px</p>
              </div>
            </div>

            {/* Profile Form */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                <div className="relative">
                  <Input 
                    value={profile.name}
                    onChange={(e) => setProfile({...profile, name: e.target.value})}
                    className="pl-10"
                  />
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                <div className="relative">
                  <Input 
                    value={profile.email}
                    onChange={(e) => setProfile({...profile, email: e.target.value})}
                    className="pl-10"
                  />
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                <div className="relative">
                  <Input 
                    value={profile.phone}
                    onChange={(e) => setProfile({...profile, phone: e.target.value})}
                    className="pl-10"
                  />
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Location</label>
                <div className="relative">
                  <Input 
                    value={profile.location}
                    onChange={(e) => setProfile({...profile, location: e.target.value})}
                    className="pl-10"
                  />
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Department</label>
                <div className="relative">
                  <Input 
                    value={profile.department}
                    onChange={(e) => setProfile({...profile, department: e.target.value})}
                    className="pl-10"
                  />
                  <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Role</label>
                <div className="relative">
                  <Input 
                    value={profile.role}
                    onChange={(e) => setProfile({...profile, role: e.target.value})}
                    className="pl-10"
                  />
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-8">
              <Button className="bg-indigo-600 hover:bg-indigo-700">
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
              <Button variant="outline">
                Cancel
              </Button>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="creative-card p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
                  <Bell className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">Notification Preferences</h3>
                  <p className="text-sm text-slate-600">Choose how you want to be notified about important updates</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {[
                { key: 'email', label: 'Email Notifications', description: 'Receive notifications via email', icon: Mail },
                { key: 'push', label: 'Push Notifications', description: 'Get real-time browser notifications', icon: Bell },
                { key: 'sms', label: 'SMS Alerts', description: 'Critical alerts sent to your phone', icon: Phone },
                { key: 'desktop', label: 'Desktop Notifications', description: 'Show notifications on your desktop', icon: Bell }
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.key} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                        <Icon className="w-5 h-5 text-slate-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-slate-800">{item.label}</h4>
                        <p className="text-sm text-slate-600">{item.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <button
                        onClick={() => setNotifications({
                          ...notifications,
                          [item.key]: !notifications[item.key as keyof typeof notifications]
                        })}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          notifications[item.key as keyof typeof notifications] 
                            ? 'bg-indigo-600' 
                            : 'bg-slate-300'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            notifications[item.key as keyof typeof notifications] 
                              ? 'translate-x-6' 
                              : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Security Settings */}
          <div className="creative-card p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">Security Settings</h3>
                  <p className="text-sm text-slate-600">Manage your account security and authentication</p>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-800 border-0">Secure</Badge>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Current Password</label>
                  <div className="relative">
                    <Input 
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter current password"
                      className="pl-10 pr-10"
                    />
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <button
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">New Password</label>
                  <div className="relative">
                    <Input 
                      type="password"
                      placeholder="Enter new password"
                      className="pl-10"
                    />
                    <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-slate-50 rounded-xl">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Shield className="w-4 h-4 text-green-600" />
                  </div>
                  <h4 className="font-medium text-slate-800">Two-Factor Auth</h4>
                  <p className="text-sm text-slate-600 mt-1">Enabled</p>
                </div>

                <div className="text-center p-4 bg-slate-50 rounded-xl">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Calendar className="w-4 h-4 text-blue-600" />
                  </div>
                  <h4 className="font-medium text-slate-800">Last Login</h4>
                  <p className="text-sm text-slate-600 mt-1">2 hours ago</p>
                </div>

                <div className="text-center p-4 bg-slate-50 rounded-xl">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Globe className="w-4 h-4 text-purple-600" />
                  </div>
                  <h4 className="font-medium text-slate-800">Active Sessions</h4>
                  <p className="text-sm text-slate-600 mt-1">3 devices</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button className="bg-red-600 hover:bg-red-700">
                  <Shield className="w-4 h-4 mr-2" />
                  Update Security
                </Button>
                <Button variant="outline">
                  <Key className="w-4 h-4 mr-2" />
                  Generate API Key
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 