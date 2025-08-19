"use client";

import React, { useState } from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ViewToggle } from "@/components/ui/view-toggle";
import { 
  // Users, 
  Search, 
  Filter, 
  Plus,
  Mail,
  MapPin,
  Calendar,
  DollarSign,
  // Star,
  TrendingUp,
  UserCheck,
  UserX,
  Clock
} from "lucide-react";

import { employees, getStats } from '@/lib/mockData';

type ViewType = 'table' | 'cards' | 'list';

const stats = getStats();

export function EmployeesPage() {
  const [currentView, setCurrentView] = useState<ViewType>('cards');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEmployees = employees.filter(employee =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 sm:space-y-8 mt-36 sm:mt-0">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-2xl flex items-center justify-center">
              <UserCheck className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
            </div>
            <Badge className="creative-badge text-xs sm:text-sm">Active</Badge>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-800">{stats.employees.active}</h3>
            <p className="text-xs sm:text-sm text-slate-600">Active Employees</p>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" />
              <span className="text-xs sm:text-sm font-medium text-green-600">+5.2%</span>
            </div>
          </div>
        </div>

        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-100 rounded-2xl flex items-center justify-center">
              <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-600" />
            </div>
            <Badge variant="secondary" className="text-xs sm:text-sm">On Leave</Badge>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-800">{stats.employees.onLeave}</h3>
            <p className="text-xs sm:text-sm text-slate-600">On Leave</p>
            <div className="flex items-center gap-2">
              <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />
              <span className="text-xs sm:text-sm font-medium text-yellow-600">Temporary</span>
            </div>
          </div>
        </div>

        <div className="stats-card group hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-100 rounded-2xl flex items-center justify-center">
              <UserX className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
            </div>
            <Badge variant="destructive" className="text-xs sm:text-sm">Inactive</Badge>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-800">{stats.employees.inactive}</h3>
            <p className="text-xs sm:text-sm text-slate-600">Inactive</p>
            <div className="flex items-center gap-2">
              <UserX className="w-3 h-3 sm:w-4 sm:h-4 text-red-500" />
              <span className="text-xs sm:text-sm font-medium text-red-600">Review Required</span>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="creative-card p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full sm:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input
                placeholder="Search employees..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full bg-slate-50 border-slate-200 focus:border-indigo-500"
              />
            </div>
            <Button variant="outline" size="sm" className="w-full sm:w-auto text-primary-foreground shadow">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full sm:w-auto">
            <ViewToggle 
              currentView={currentView} 
              onViewChange={(view) => setCurrentView(view as ViewType)}
              availableViews={['table', 'cards', 'list']}
              className="w-full sm:w-auto justify-between"
            />
            <Button size="sm" className="bg-indigo-600 text-slate-100 hover:bg-indigo-700 w-full sm:w-auto">
              <Plus className="w-4 h-4 mr-2" />
              Add Employee
            </Button>
          </div>
        </div>

        {/* Content based on view */}
        {currentView === 'cards' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredEmployees.map((employee) => (
              <div key={employee.id} className="creative-card p-4 sm:p-6 group hover:scale-105 transition-transform">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                  <Avatar className="w-16 h-16 border-4 border-white shadow-lg">
                    <AvatarImage src={employee.avatar} alt={employee.name} />
                    <AvatarFallback className="text-lg font-semibold">
                      {employee.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 w-full text-center sm:text-left">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
                      <h3 className="text-lg font-bold text-slate-800">{employee.name}</h3>
                      <Badge className={`${
                        employee.status === 'active' ? 'bg-green-100 text-green-800' :
                        employee.status === 'on-leave' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      } border-0 text-xs`}>
                        {employee.status}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium text-slate-600 mb-1">{employee.position}</p>
                    <p className="text-sm text-slate-500 mb-4">{employee.department}</p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-center sm:justify-start gap-2">
                        <Mail className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-600 truncate">{employee.email}</span>
                      </div>
                      <div className="flex items-center justify-center sm:justify-start gap-2">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-600">{employee.location}</span>
                      </div>
                      <div className="flex items-center justify-center sm:justify-start gap-2">
                        <DollarSign className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-600">${employee.salary.toLocaleString()}</span>
                      </div>
                    </div>
                    
                    <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-1">
                      {employee.skills.slice(0, 3).map((skill, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                      {employee.skills.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{employee.skills.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {currentView === 'table' && (
          <div className="creative-card p-2 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[200px]">Employee</TableHead>
                  <TableHead className="min-w-[150px]">Position</TableHead>
                  <TableHead className="min-w-[120px]">Department</TableHead>
                  <TableHead className="min-w-[100px]">Status</TableHead>
                  <TableHead className="min-w-[120px]">Location</TableHead>
                  <TableHead className="min-w-[100px]">Salary</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEmployees.map((employee) => (
                  <TableRow key={employee.id} className="hover:bg-slate-50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={employee.avatar} alt={employee.name} />
                          <AvatarFallback>{employee.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="font-medium text-slate-800 truncate">{employee.name}</p>
                          <p className="text-sm text-slate-500 truncate">{employee.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium min-w-0">
                      <span className="truncate block">{employee.position}</span>
                    </TableCell>
                    <TableCell className="min-w-0">
                      <span className="truncate block">{employee.department}</span>
                    </TableCell>
                    <TableCell>
                      <Badge className={`${
                        employee.status === 'active' ? 'bg-green-100 text-green-800' :
                        employee.status === 'on-leave' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      } border-0 text-xs`}>
                        {employee.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="min-w-0">
                      <span className="truncate block">{employee.location}</span>
                    </TableCell>
                    <TableCell className="min-w-0">
                      <span className="truncate block">${employee.salary.toLocaleString()}</span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}

        {currentView === 'list' && (
          <div className="space-y-4">
            {filteredEmployees.map((employee) => (
              <div key={employee.id} className="creative-card p-4 hover:bg-slate-50 transition-colors">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={employee.avatar} alt={employee.name} />
                    <AvatarFallback>{employee.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 w-full">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-slate-800">{employee.name}</h3>
                        <p className="text-sm text-slate-600">{employee.position} • {employee.department}</p>
                      </div>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
                        <Badge className={`${
                          employee.status === 'active' ? 'bg-green-100 text-green-800' :
                          employee.status === 'on-leave' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        } border-0 text-xs w-fit`}>
                          {employee.status}
                        </Badge>
                        <span className="text-sm text-slate-500">{employee.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
} 