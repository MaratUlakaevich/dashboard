"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Bell, Search, Settings, X, Menu } from "lucide-react";
import { useSearch } from '@/lib/searchContext';
import { SearchResults } from '@/components/search/SearchResults';
import type { SearchResult } from '@/lib/searchContext';

interface HeaderProps {
  currentPage: string;
  isSidebarCollapsed: boolean;
  onNavigate?: (page: string) => void;
  onToggleSidebar?: () => void;
}

export function Header({ currentPage, isSidebarCollapsed, onNavigate, onToggleSidebar }: HeaderProps) {
  const { searchTerm, setSearchTerm, isSearchOpen, setIsSearchOpen, clearSearch } = useSearch();
  const [isFocused, setIsFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close search on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
        setIsFocused(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [setIsSearchOpen]);

  const handleSearchFocus = () => {
    setIsFocused(true);
    setIsSearchOpen(true);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (value) {
      setIsSearchOpen(true);
    }
  };

  const handleResultClick = (result: SearchResult) => {
    // Navigate to the appropriate page
    if (result.url && onNavigate) {
      const page = result.url.replace('/', '');
      onNavigate(page);
    }
    
    // Close search
    clearSearch();
    setIsFocused(false);
  };

  const handleClearSearch = () => {
    clearSearch();
    setIsFocused(false);
  };
  const getPageTitle = (page: string) => {
    const titles: { [key: string]: string } = {
      overview: 'Dashboard Overview',
      dynamic: 'Dynamic Dashboard',
      'height-examples': 'Height Examples',
      employees: 'Employee Management',
      departments: 'Department Overview',
      systems: 'System Monitoring',
      security: 'Security Center',
      analytics: 'Analytics Dashboard',
      tasks: 'Task Management',
      settings: 'System Settings',
      help: 'Help & Support'
    };
    return titles[page] || 'Dashboard';
  };

  return (
    <div className={`fixed sm:relative bg-white/70 backdrop-blur-sm border-b border-white/20 w-full sm:w-auto right-0 z-40 transition-all duration-300 ease-in-out ${
        isSidebarCollapsed ? 'ml-0' : 'ml-64'
      } lg:ml-16`}
      style={{
        animationDelay: '100ms'
      }}
    >
      
      {/* Content */}
      <div className="relative flex flex-col sm:flex-row gap-4 items-center justify-between px-4 sm:px-6 py-4">
        {/* Left Section */}
        <div className="flex items-center gap-4 w-full">
          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleSidebar}
            className="lg:hidden hover:bg-white/20"
          >
            <Menu className="w-5 h-5 text-slate-600" />
          </Button>
          
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-slate-800">{getPageTitle(currentPage)}</h1>
            <p className="text-sm text-slate-600">Welcome back, John</p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex flex-col sm:flex-row w-full items-center gap-2 sm:gap-3">
          {/* Search - Mobile */}
          <div ref={searchRef} className="relative md:hidden w-full sm:w-60">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4 z-10" />
            <Input
              placeholder="Search..."
              value={searchTerm}
              onChange={handleSearchChange}
              onFocus={handleSearchFocus}
              className={`pl-10 pr-10 py-2 w-full text-primary-foreground bg-white/70 backdrop-blur-sm border-white/20 focus:bg-white/95 transition-all duration-200 ${
                isFocused || isSearchOpen ? 'ring-2 ring-indigo-300 border-indigo-300' : ''
              }`}
            />
            {searchTerm && (
              <button
                onClick={handleClearSearch}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            
            {/* Search Results */}
            {isSearchOpen && (
              <SearchResults onResultClick={handleResultClick} />
            )}
          </div>

          {/* Search - Desktop */}
          <div ref={searchRef} className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4 z-10" />
            <Input
              placeholder="Search employees, tasks, systems..."
              value={searchTerm}
              onChange={handleSearchChange}
              onFocus={handleSearchFocus}
              className={`pl-10 pr-10 py-2 w-80 text-primary-foreground bg-white/70 backdrop-blur-sm border-white/20 focus:bg-white/95 transition-all duration-200 ${
                isFocused || isSearchOpen ? 'ring-2 ring-indigo-300 border-indigo-300' : ''
              }`}
            />
            {searchTerm && (
              <button
                onClick={handleClearSearch}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            
            {/* Search Results */}
            {isSearchOpen && (
              <SearchResults onResultClick={handleResultClick} />
            )}
          </div>

          <div className="absolute right-4 top-6 md:right-0 md:top-0 md:relative flex flex-col sm:flex-row items-center gap-2">
            {/* Notifications */}
            <Button variant="ghost" size="sm" className="relative hover:bg-white/20">
              <Bell className="w-4 h-4 text-slate-600" />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center text-xs bg-red-500 text-white">
                3
              </Badge>
            </Button>

            {/* Settings */}
            <Button variant="ghost" size="sm" className="hidden sm:flex hover:bg-white/20">
              <Settings className="w-4 h-4 text-slate-600" />
            </Button>

            {/* User Profile */}
            <div className="flex items-center gap-2 hidden lg:flex pl-2 sm:pl-3 border-l border-white/20">
              <Avatar className="w-8 h-8">
                <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-slate-800">John Doe</p>
                <p className="text-xs text-slate-600">Administrator</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 