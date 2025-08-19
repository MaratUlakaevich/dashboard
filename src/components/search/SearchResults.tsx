"use client";

import React from 'react';
import { useSearch, SearchResult } from '@/lib/searchContext';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Users, 
  Building2, 
  CheckSquare, 
  Server, 
  Shield,
  Search,
  FileText
} from 'lucide-react';

interface SearchResultsProps {
  onResultClick: (result: SearchResult) => void;
}

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'employees': return Users;
    case 'departments': return Building2;
    case 'tasks': return CheckSquare;
    case 'systems': return Server;
    case 'security': return Shield;
    default: return FileText;
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'employees': return 'bg-blue-100 text-blue-600';
    case 'departments': return 'bg-purple-100 text-purple-600';
    case 'tasks': return 'bg-green-100 text-green-600';
    case 'systems': return 'bg-yellow-100 text-yellow-600';
    case 'security': return 'bg-red-100 text-red-600';
    default: return 'bg-gray-100 text-gray-600';
  }
};

export function SearchResults({ onResultClick }: SearchResultsProps) {
  const { searchResults, searchTerm, isSearchOpen } = useSearch();

  if (!isSearchOpen || !searchTerm.trim()) {
    return null;
  }

  return (
    <div className="absolute top-full left-0 right-0 mt-1 bg-white/95 backdrop-blur-xl rounded-lg shadow-2xl border border-white/20 max-h-96 overflow-y-auto z-50">
      {searchResults.length === 0 ? (
        <div className="p-4 text-center text-slate-500">
          <Search className="w-6 h-6 mx-auto mb-2" />
          <p className="text-sm">Результаты не найдены</p>
          <p className="text-xs text-slate-400">Попробуйте изменить поисковый запрос</p>
        </div>
      ) : (
        <div className="py-2">
          {/* Group results by category */}
          {['employees', 'departments', 'tasks', 'systems', 'security'].map(category => {
            const categoryResults = searchResults.filter(result => result.category === category);
            if (categoryResults.length === 0) return null;

            const CategoryIcon = getCategoryIcon(category);
            const categoryLabels = {
              employees: 'Сотрудники',
              departments: 'Отделы',
              tasks: 'Задачи',
              systems: 'Системы',
              security: 'Безопасность'
            };

            return (
              <div key={category}>
                <div className="px-3 py-2 border-b border-slate-100">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-600 uppercase tracking-wide">
                    <CategoryIcon className="w-3 h-3" />
                    {categoryLabels[category as keyof typeof categoryLabels]}
                  </div>
                </div>
                
                {categoryResults.slice(0, 3).map((result, index) => (
                  <button
                    key={`${result.id}-${index}`}
                    onClick={() => onResultClick(result)}
                    className="w-full px-3 py-3 text-left hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      {/* Avatar for employees */}
                      {result.category === 'employees' && (
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={result.avatar} />
                          <AvatarFallback className="text-xs">
                            {result.title.split(' ').map(n => n[0]).join('').slice(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                      )}
                      
                      {/* Icon for other categories */}
                      {result.category !== 'employees' && (
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getCategoryColor(result.category)}`}>
                          <CategoryIcon className="w-4 h-4" />
                        </div>
                      )}

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-slate-800 truncate">
                            {result.title}
                          </h4>
                          <Badge variant="outline" className="ml-2 text-xs">
                            {result.relevance}
                          </Badge>
                        </div>
                        
                        {result.description && (
                          <p className="text-sm text-slate-500 truncate mt-1">
                            {result.description}
                          </p>
                        )}

                        {result.metadata && Object.keys(result.metadata).length > 0 && (
                          <div className="flex gap-2 mt-2">
                            {Object.entries(result.metadata).slice(0, 2).map(([key, value]) => (
                              <Badge key={key} variant="secondary" className="text-xs">
                                {key}: {value}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                ))}

                {categoryResults.length > 3 && (
                  <div className="px-3 py-2 text-center">
                    <span className="text-xs text-slate-500">
                      и еще {categoryResults.length - 3} результатов в категории {categoryLabels[category as keyof typeof categoryLabels]}
                    </span>
                  </div>
                )}
              </div>
            );
          })}

          {/* Footer */}
          <div className="px-3 py-2 border-t border-slate-100 bg-slate-50 text-center">
            <p className="text-xs text-slate-500">
              Найдено {searchResults.length} результатов по запросу &quot;{searchTerm}&quot;
            </p>
          </div>
        </div>
      )}
    </div>
  );
}