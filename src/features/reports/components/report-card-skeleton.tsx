
import React from 'react';

export function ReportCardSkeleton() {
  return (
    <div className="bg-white rounded-xl p-4 space-y-3 animate-pulse">
      <div className="h-5 bg-gray-200 rounded w-3/4"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
      <div className="h-4 bg-gray-200 rounded w-5/6"></div>
      <div className="h-4 bg-gray-200 rounded w-2/3"></div>
    </div>
  );
}

export function ReportsListSkeleton() {
  return (
    <div className="space-y-4 p-4">
      {[1, 2, 3, 4, 5].map(function(i) {
        return <ReportCardSkeleton key={i} />;
      })}
    </div>
  );
}
