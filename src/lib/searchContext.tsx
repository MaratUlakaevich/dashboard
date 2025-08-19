"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { 
  employees, 
  departments, 
  tasks, 
  systems, 
  securityEvents, 
  faqItems, 
  supportChannels 
} from './mockData';
import type { Employee, Department, Task, System, SecurityEvent } from './mockData';

// Define FAQ and SupportChannel types locally
interface FAQ {
  id: number;
  question: string;
  answer: string;
  category?: string;
  tags?: string[];
}

interface SupportChannel {
  id: number;
  name: string;
  description: string;
  contact: string;
  icon: string;
  available: string;
}

// Search result types
export type SearchResultType = 'employee' | 'department' | 'task' | 'system' | 'security' | 'faq' | 'support';

export interface SearchResult {
  id: string;
  type: SearchResultType;
  title: string;
  description: string;
  relevance: number;
  data: Employee | Department | Task | System | SecurityEvent | FAQ | SupportChannel;
  category: string;
  url?: string;
  avatar?: string;
  metadata?: Record<string, string | number>;
}

interface SearchContextType {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  results: SearchResult[];
  searchResults: SearchResult[];
  isSearching: boolean;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  clearSearch: () => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Search function
  const performSearch = useCallback((term: string): SearchResult[] => {
    if (!term || term.length < 2) return [];

    const searchResults: SearchResult[] = [];
    const lowerTerm = term.toLowerCase();

    // Search employees
    employees.forEach(employee => {
      const relevance = calculateRelevance(lowerTerm, [
        employee.name,
        employee.email,
        employee.department,
        employee.position,
        employee.location,
        ...employee.skills
      ]);

      if (relevance > 0) {
        searchResults.push({
          id: `employee-${employee.id}`,
          type: 'employee',
          title: employee.name,
          description: `${employee.position} in ${employee.department}`,
          relevance,
          data: employee,
          category: 'employees',
          url: '/employees',
          avatar: employee.avatar,
          metadata: {
            department: employee.department,
            position: employee.position,
            status: employee.status
          }
        });
      }
    });

    // Search departments
    departments.forEach(dept => {
      const relevance = calculateRelevance(lowerTerm, [
        dept.name,
        dept.manager
      ]);

      if (relevance > 0) {
        searchResults.push({
          id: `department-${dept.id}`,
          type: 'department',
          title: dept.name,
          description: `Managed by ${dept.manager} • ${dept.employeeCount} employees`,
          relevance,
          data: dept,
          category: 'departments',
          url: '/departments',
          metadata: {
            manager: dept.manager,
            employees: dept.employeeCount,
            budget: dept.budget
          }
        });
      }
    });

    // Search tasks
    tasks.forEach(task => {
      const relevance = calculateRelevance(lowerTerm, [
        task.title,
        task.description,
        task.category,
        ...task.labels
      ]);

      if (relevance > 0) {
        searchResults.push({
          id: `task-${task.id}`,
          type: 'task',
          title: task.title,
          description: task.description.substring(0, 100) + '...',
          relevance,
          data: task,
          category: 'tasks',
          url: '/tasks',
          metadata: {
            status: task.status,
            priority: task.priority,
            assignee: task.assigneeId
          }
        });
      }
    });

    // Search systems
    systems.forEach(system => {
      const relevance = calculateRelevance(lowerTerm, [
        system.name,
        system.type,
        system.location
      ]);

      if (relevance > 0) {
        searchResults.push({
          id: `system-${system.id}`,
          type: 'system',
          title: system.name,
          description: `${system.type} • ${system.location} • ${system.status}`,
          relevance,
          data: system,
          category: 'systems',
          url: '/systems',
          metadata: {
            type: system.type,
            status: system.status,
            uptime: system.uptime
          }
        });
      }
    });

    // Search security events
    securityEvents.forEach(event => {
      const relevance = calculateRelevance(lowerTerm, [
        event.title,
        event.description,
        event.type,
        event.source
      ]);

      if (relevance > 0) {
        searchResults.push({
          id: `security-${event.id}`,
          type: 'security',
          title: event.title,
          description: event.description.substring(0, 100) + '...',
          relevance,
          data: event,
          category: 'Security',
          url: '/security'
        });
      }
    });

    // Search FAQs
    faqItems.forEach((faq: FAQ) => {
      const relevance = calculateRelevance(lowerTerm, [
        faq.question,
        faq.answer,
        faq.category || '',
        ...(faq.tags || [])
      ]);

      if (relevance > 0) {
        searchResults.push({
          id: `faq-${faq.id}`,
          type: 'faq',
          title: faq.question,
          description: faq.answer.substring(0, 100) + '...',
          relevance,
          data: faq,
          category: 'Help & FAQ',
          url: '/help'
        });
      }
    });

    // Search support channels
    supportChannels.forEach(channel => {
      const relevance = calculateRelevance(lowerTerm, [
        channel.name,
        channel.description,
        channel.contact
      ]);

      if (relevance > 0) {
        searchResults.push({
          id: `support-${channel.id}`,
          type: 'support',
          title: channel.name,
          description: channel.description,
          relevance,
          data: channel,
          category: 'Support',
          url: '/help'
        });
      }
    });

    // Sort by relevance
    return searchResults.sort((a, b) => b.relevance - a.relevance).slice(0, 20);
  }, []);

  // Calculate relevance score
  const calculateRelevance = (searchTerm: string, fields: string[]): number => {
    let score = 0;
    
    fields.forEach(field => {
      const fieldLower = field.toLowerCase();
      
      // Exact match gets highest score
      if (fieldLower === searchTerm) {
        score += 100;
      }
      // Starts with search term
      else if (fieldLower.startsWith(searchTerm)) {
        score += 80;
      }
      // Contains search term
      else if (fieldLower.includes(searchTerm)) {
        score += 60;
      }
      // Fuzzy match (simple word matching)
      else {
        const words = searchTerm.split(' ');
        words.forEach(word => {
          if (word.length > 2 && fieldLower.includes(word)) {
            score += 20;
          }
        });
      }
    });

    return score;
  };

  // Debounced search
  useEffect(() => {
    if (!searchTerm) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    
    const timeoutId = setTimeout(() => {
      const searchResults = performSearch(searchTerm);
      setResults(searchResults);
      setIsSearching(false);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, performSearch]);

  const clearSearch = () => {
    setSearchTerm('');
    setResults([]);
    setIsSearchOpen(false);
  };

  return (
    <SearchContext.Provider value={{
      searchTerm,
      setSearchTerm,
      results,
      searchResults: results,
      isSearching,
      isSearchOpen,
      setIsSearchOpen,
      clearSearch
    }}>
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);
  if (context === undefined) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
}
