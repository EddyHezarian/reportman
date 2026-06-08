
import React from 'react';
import type { ReportTranscript } from '../types/reports.types';

interface ReportCardProps {
  report: ReportTranscript;
  onClick?: () => void;
}

const statusLabels: Record<string, string> = {
  drafted: 'پیش نویس',
  created: 'ایجاد شده',
  processing: 'در حال کارپردازی',
  delivered: 'تحویل داده شده',
};

const statusColors: Record<string, string> = {
  drafted: 'bg-gray-100 text-gray-600',
  created: 'bg-blue-100 text-blue-600',
  processing: 'bg-yellow-100 text-yellow-600',
  delivered: 'bg-green-100 text-green-600',
};

export function ReportCard({ report, onClick }: ReportCardProps) {
  const reportData = report.report;
  const buildingSupervision = reportData.buildingSupervision;
  const buildingSupervisor = buildingSupervision.buildingSupervisor;
  const engineerName = buildingSupervisor.firstName + ' ' + buildingSupervisor.lastName;
  const inspectionDate = new Date(reportData.inspectionDate);
  const formattedDate = new Intl.DateTimeFormat('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(inspectionDate);

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl border border-gray-200 p-4 space-y-3 cursor-pointer hover:shadow-md transition-shadow"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-black">{engineerName}</h3>
        <span className={"px-3 py-1 rounded-full text-xs " + (statusColors[report.status] || 'bg-gray-100 text-gray-600')}>
          {statusLabels[report.status] || report.status}
        </span>
      </div>
      <div className="text-sm text-gray-600 space-y-1">
        <div className="flex items-center gap-2">
          <span className="text-gray-400">تاریخ ملاقات:</span>
          <span>{formattedDate}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gray-400">آدرس :</span>
          <span className="line-clamp-1">{report.organization.address.text || report.organization.address.title}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gray-400">ارگان ارجاعی:</span>
          <span>{report.organization.title}</span>
        </div>
      </div>
    </div>
  );
}
