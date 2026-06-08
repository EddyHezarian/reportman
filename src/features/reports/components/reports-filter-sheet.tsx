'use client';

import React, { useState } from 'react';
import DatePicker from 'react-multi-date-picker';
import persian from 'react-date-object/calendars/persian';
import persian_fa from 'react-date-object/locales/persian_fa';
import DateObject from 'react-date-object';
import { X } from 'lucide-react';
import { ORDER_OPTIONS, STATUS_OPTIONS, ORGANIZATION_OPTIONS } from '../constants/reports.constants';
import type { ReportListFilters, OrganizationType } from '../types/reports.types';

interface ReportsFilterSheetProps {
  isOpen: boolean;
  onClose: () => void;
  initialFilters: ReportListFilters;
  onApplyFilters: (filters: ReportListFilters) => void;
  onResetFilters: () => void;
}

export function ReportsFilterSheet({
  isOpen,
  onClose,
  initialFilters,
  onApplyFilters,
  onResetFilters,
}: ReportsFilterSheetProps) {
  const [order, setOrder] = useState<'DESC' | 'ASC'>(initialFilters.order || 'DESC');
  const [fromDate, setFromDate] = useState<DateObject | null>(
    initialFilters.fromDate ? new DateObject(initialFilters.fromDate) : null
  );
  const [toDate, setToDate] = useState<DateObject | null>(
    initialFilters.toDate ? new DateObject(initialFilters.toDate) : null
  );
  const [status, setStatus] = useState<string | undefined>(initialFilters.statuses);
  const [organizationType, setOrganizationType] = useState<OrganizationType | undefined>(
    initialFilters.organizationType
  );

  const handleApply = () => {
    onApplyFilters({
      order,
      fromDate: fromDate ? fromDate.toDate().toISOString() : undefined,
      toDate: toDate ? toDate.toDate().toISOString() : undefined,
      statuses: status,
      organizationType,
    });
    onClose();
  };

  const handleReset = () => {
    setOrder('DESC');
    setFromDate(null);
    setToDate(null);
    setStatus(undefined);
    setOrganizationType(undefined);
    onResetFilters();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div
        className="fixed inset-0 bg-black/30"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-t-[24px] w-full max-h-[90vh] overflow-y-auto pb-safe">
        <div className="sticky top-0 bg-white px-6 pt-4 pb-3 border-b border-[#B8B8B8]">
           <div
          style={{ top: 12 }}
          className="absolute left-1/2 -translate-x-1/2 w-[69px] h-[6px] bg-black rounded-full"
          />
          <div className="mt-[8px] flex items-center justify-between">
            <h2 className="text-l font-bold text-black">فیلتر کردن گزارشات</h2>
            <button
              onClick={handleReset}
              className="text-red-600 text-sm font-medium"
            >
              بازنشانی
            </button>
          </div>
          
        </div>

        <div className="p-6 space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-medium text-black">مرتب‌سازی</label>
            <div className="flex flex-wrap gap-2">
              {ORDER_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setOrder(option.value)}
                  className={`h-[32px] px-4 rounded-[8px] text-xs font-medium transition-colors ${
                    order === option.value
                      ? 'bg-black text-white'
                      : 'bg-white border border-[#B8B8B8] text-black'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-black">بازه زمانی گزارش</label>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-[#A0A0A0]">شروع بازه</label>
                <DatePicker
                  value={fromDate}
                  onChange={setFromDate}
                  calendar={persian}
                  locale={persian_fa}
                  format="YYYY/MM/DD"
                  render={(value, openCalendar) => (
                    <button
                      onClick={openCalendar}
                      className="w-full h-[48px] px-4 border border-[#B8B8B8] rounded-[8px] bg-white text-sm text-black text-right"
                    >
                      {value || 'انتخاب تاریخ'}
                    </button>
                  )}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-[#A0A0A0]">پایان بازه</label>
                <DatePicker
                  value={toDate}
                  onChange={setToDate}
                  calendar={persian}
                  locale={persian_fa}
                  format="YYYY/MM/DD"
                  render={(value, openCalendar) => (
                    <button
                      onClick={openCalendar}
                      className="w-full h-[48px] px-4 border border-[#B8B8B8] rounded-[8px] bg-white text-sm text-black text-right"
                    >
                      {value || 'انتخاب تاریخ'}
                    </button>
                  )}
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-black">وضعیت کارپردازی</label>
            <div className="flex flex-wrap gap-2">
              {STATUS_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setStatus(status === option.value ? undefined : option.value)}
                  className={`h-[32px] px-4 rounded-[8px] text-xs font-medium transition-colors ${
                    status === option.value
                      ? 'bg-black text-white'
                      : 'bg-white border border-[#B8B8B8] text-black'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-black">ارگان تحویلی</label>
            <div className="flex flex-wrap gap-2">
              {ORGANIZATION_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setOrganizationType(organizationType === option.value ? undefined : option.value)}
                  className={`h-[32px] px-4 rounded-[8px] text-xs font-medium transition-colors ${
                    organizationType === option.value
                      ? 'bg-black text-white'
                      : 'bg-white border border-[#B8B8B8] text-black'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-white p-6 pt-3 border-t border-[#B8B8B8]">
          <button
            onClick={handleApply}
            className="w-full h-[48px] bg-black text-white rounded-[8px] text-sm font-medium"
          >
            اعمال فیلترها
          </button>
        </div>
      </div>
    </div>
  );
}
