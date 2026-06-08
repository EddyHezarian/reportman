

'use client';

import React, { useCallback, useRef, TouchEvent } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { useReports } from '../hooks/use-reports';
import { useDebounce } from '../hooks/use-debounce';
import { ReportCard } from './report-card';
import { ReportsListSkeleton } from './report-card-skeleton';
import { ReportsEmptyState, ReportsErrorState } from './report-empty-state';
import { ReportDetailSheet } from './report-detail-sheet';
import { ReportsFilterSheet } from './reports-filter-sheet';
import { getTodayDateRange } from '../utils/date.utils';
import type { ReportTranscript, ReportListFilters } from '../types/reports.types';

type ShortcutType = 'today' | 'created' | 'processing' | null;

interface ReportsListProps {
  filters?: ReportListFilters;
}

export function ReportsList({ filters }: ReportsListProps) {
  const { data, isLoading, isError, fetchNextPage, hasNextPage, refetch } = useReports(filters);
  const [selectedReport, setSelectedReport] = React.useState<ReportTranscript | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const lastElementRef = useCallback(
    function(node: HTMLDivElement | null) {
      if (isLoading) return;
      if (observerRef.current) observerRef.current.disconnect();
      observerRef.current = new IntersectionObserver(function(entries) {
        if (entries[0].isIntersecting && hasNextPage) {
          fetchNextPage();
        }
      });
      if (node) observerRef.current.observe(node);
    },
    [isLoading, hasNextPage, fetchNextPage]
  );

  const allReports = data ? data.pages.flatMap(function(page) { return page.data; }) : [];

  const handleReportClick = useCallback((report: ReportTranscript) => {
    setSelectedReport(report);
  }, []);

  const handleCloseSheet = useCallback(() => {
    setSelectedReport(null);
  }, []);

  if (isLoading && !data) {
    return <ReportsListSkeleton />;
  }

  if (isError) {
    return <ReportsErrorState onRetry={refetch} />;
  }

  if (!isLoading && allReports.length === 0) {
    return <ReportsEmptyState />;
  }

  return (
    <>
      <div className="space-y-4">
        {allReports.map(function(report, index) {
          return (
            <div
              key={`${report.id}-${index}`}
              ref={index === allReports.length - 1 ? lastElementRef : null}
            >
              <ReportCard report={report} onClick={() => handleReportClick(report)} />
            </div>
          );
        })}
        {isLoading && (
          <div className="flex justify-center py-4">
            <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>
      <ReportDetailSheet 
        report={selectedReport} 
        isOpen={!!selectedReport} 
        onClose={handleCloseSheet} 
      />
    </>
  );
}

interface PullToRefreshElement extends HTMLDivElement {
  _startY?: number;
  _shouldRefresh?: boolean;
}

export function ReportsListContainer() {
  const [isRefreshing, setIsRefreshing] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [activeShortcut, setActiveShortcut] = React.useState<ShortcutType>(null);
  const [isFilterSheetOpen, setIsFilterSheetOpen] = React.useState(false);
  const [advancedFilters, setAdvancedFilters] = React.useState<ReportListFilters>({});
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const hasActiveAdvancedFilters = React.useMemo(() => {
    return Object.keys(advancedFilters).length > 0;
  }, [advancedFilters]);

  const filters: ReportListFilters = React.useMemo(() => {
    let filters: ReportListFilters = { ...advancedFilters };

    if (debouncedSearchTerm.trim()) {
      filters.searchTerm = debouncedSearchTerm.trim();
      filters.searchBy = 'buildingSupervisorName';
    }

    if (activeShortcut === 'today') {
      const { fromDate, toDate } = getTodayDateRange();
      filters.fromDate = fromDate;
      filters.toDate = toDate;
    } else if (activeShortcut === 'created') {
      filters.statuses = 'created';
    } else if (activeShortcut === 'processing') {
      filters.statuses = 'processing';
    }

    return filters;
  }, [debouncedSearchTerm, activeShortcut, advancedFilters]);

  const { refetch } = useReports(filters);

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await refetch();
    setIsRefreshing(false);
  }, [refetch]);

  const handleClearSearch = useCallback(() => {
    setSearchTerm('');
  }, []);

  const handleShortcutClick = useCallback((shortcut: ShortcutType) => {
    setActiveShortcut(prev => prev === shortcut ? null : shortcut);
    setAdvancedFilters({});
  }, []);

  const handleApplyFilters = useCallback((newFilters: ReportListFilters) => {
    setAdvancedFilters(newFilters);
    setActiveShortcut(null);
    setSearchTerm('');
  }, []);

  const handleResetFilters = useCallback(() => {
    setAdvancedFilters({});
  }, []);

  const shortcuts = [
    { type: 'today' as const, label: 'گزارش‌های امروز' },
    { type: 'created' as const, label: 'ایجاد شده' },
    { type: 'processing' as const, label: 'در حال کارپردازی' },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <div className="sticky top-0 bg-[#FAFAFA] pt-[64px] px-[30px] pb-4 z-10">
        <div className="flex items-center gap-2">
          <div className="flex-1 relative">
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              <Search className="w-6 h-6 text-[#B8B8B8]" />
            </div>
            {searchTerm && (
              <button
                onClick={handleClearSearch}
                className="absolute left-4 top-1/2 -translate-y-1/2"
              >
                <X className="w-5 h-5 text-[#A0A0A0]" />
              </button>
            )}
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setAdvancedFilters({});
              }}
              placeholder="نام مهندس را جست و جو کنید"
              className="w-full h-[48px] pr-12 pl-12 border border-[#A0A0A0] rounded-[8px] bg-white text-sm text-black placeholder:text-[#B8B8B8] focus:outline-none"
            />
          </div>
          <button
            onClick={() => setIsFilterSheetOpen(true)}
            className={`w-[48px] h-[48px] border rounded-[8px] flex items-center justify-center transition-colors ${
              hasActiveAdvancedFilters
                ? 'border-black bg-black'
                : 'border-[#A0A0A0] bg-white'
            }`}
          >
            <Filter className={`w-6 h-6 ${hasActiveAdvancedFilters ? 'text-white' : 'text-black'}`} />
          </button>
          
        </div>
      </div>
      <div className="px-[30px] pb-4">
        <div className="h-[1px] bg-[#B8B8B8] mb-2" />
        <div className="flex overflow-x-auto gap-2 mt-2 scrollbar-hide">
          {shortcuts.map(function(shortcut) {
            const isActive = activeShortcut === shortcut.type;
            return (
              <button
                key={shortcut.type}
                onClick={() => handleShortcutClick(shortcut.type)}
                className={`h-[24px] px-3 border rounded-[8px] text-xs font-normal whitespace-nowrap flex-shrink-0 transition-colors ${
                  isActive
                    ? 'border-black bg-black text-white'
                    : 'border-[#B8B8B8] bg-white text-black'
                }`}
              >
                {shortcut.label}
              </button>
            );
          })}
        </div>
      </div>
      <div
        className="px-4 pb-8"
        onTouchStart={function(e: TouchEvent<PullToRefreshElement>) {
          if (window.scrollY === 0) {
            e.currentTarget._startY = e.touches[0].clientY;
          }
        }}
        onTouchMove={function(e: TouchEvent<PullToRefreshElement>) {
          if (window.scrollY === 0) {
            const startY = e.currentTarget._startY;
            const currentY = e.touches[0].clientY;
            if (startY !== undefined && currentY - startY > 100) {
              e.currentTarget._shouldRefresh = true;
            }
          }
        }}
        onTouchEnd={function(e: TouchEvent<PullToRefreshElement>) {
          if (e.currentTarget._shouldRefresh) {
            e.currentTarget._shouldRefresh = false;
            handleRefresh();
          }
        }}
      >
        {isRefreshing && (
          <div className="flex justify-center py-4">
            <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin" />
          </div>
        )}
        <ReportsList filters={filters} />
      </div>
      <ReportsFilterSheet
        isOpen={isFilterSheetOpen}
        onClose={() => setIsFilterSheetOpen(false)}
        initialFilters={advancedFilters}
        onApplyFilters={handleApplyFilters}
        onResetFilters={handleResetFilters}
      />
    </div>
  );
}
