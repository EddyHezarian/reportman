
import React from 'react';

export function ReportsEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-8 text-center">
      <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-black mb-2">گزارشی یافت نشد</h3>
      <p className="text-gray-500 text-sm">در حال حاضر گزارشی برای نمایش وجود ندارد</p>
    </div>
  );
}

export function ReportsErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-8 text-center">
      <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mb-4">
        <svg className="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-black mb-2">خطا در بارگذاری</h3>
      <p className="text-gray-500 text-sm mb-4">متاسفانه مشکلی در بارگذاری گزارش‌ها پیش آمد</p>
      <button
        onClick={onRetry}
        className="px-6 py-2 bg-black text-white rounded-lg hover:bg-black/90 transition-colors"
      >
        تلاش مجدد
      </button>
    </div>
  );
}
