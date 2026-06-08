
'use client';

import React, { useEffect, useState } from 'react';
import { Download, Phone } from 'lucide-react';
import type { ReportTranscript } from '../types/reports.types';
import { formatPersianDateTime } from '../utils/date.utils';
import { Button } from '../../../components/ui/button';
import { reportsApi } from '../api/reports.api';
import { useToast } from '../../../components/ui/use-toast';
import { StampedFilesSection } from './stamped-files-section';

interface ReportDetailSheetProps {
  report: ReportTranscript | null;
  isOpen: boolean;
  onClose: () => void;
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

export function ReportDetailSheet({ report, isOpen, onClose }: ReportDetailSheetProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!report || !isOpen) return null;

  const buildingSupervisor = report.report.buildingSupervision.buildingSupervisor;
  const engineerName = `${buildingSupervisor.firstName} ${buildingSupervisor.lastName}`;
  const engineerMobile = (buildingSupervisor as any).mobile || '';

  let meetingDateTime = null;
  if ((report.report as any).supplyMeeting?.dateAndTime?.start) {
    meetingDateTime = formatPersianDateTime((report.report as any).supplyMeeting.dateAndTime.start);
  }

  const meetingAddress = (report.report as any).supplyMeeting?.address?.text || '';

  const organizationTitle = report.organization.title;
  const organizationDistrict = report.organization.district ? `منطقه ${report.organization.district}` : '';
  const fullOrganizationTitle = organizationDistrict ? `${organizationTitle} ${organizationDistrict}` : organizationTitle;

  const handlePhoneClick = () => {
    if (engineerMobile) {
      window.location.href = `tel:${engineerMobile}`;
    }
  };

  const handleDownload = async () => {
    const filename = report.report.pdf?.files[0]?.filename;
    if (!filename) {
      toast({
        title: 'خطا',
        description: 'فایل گزارش یافت نشد',
        variant: 'destructive',
      });
      return;
    }

    try {
      setIsDownloading(true);
      const blob = await reportsApi.downloadFile(filename);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      toast({
        title: 'موفق',
        description: 'گزارش با موفقیت دانلود شد',
        variant: 'success',
      });
    } catch {
      toast({
        title: 'خطا',
        description: 'دانلود گزارش با خطا مواجه شد',
        variant: 'destructive',
      });
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col">
      <div 
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      <div className="mt-auto flex flex-col bg-white rounded-t-[24px] h-[80vh] relative">
        <div className="flex justify-center pt-4 pb-2">
          <div className="w-12 h-1 bg-gray-300 rounded-full" />
        </div>
        
        <div className="flex-1 overflow-y-auto px-[30px] pl-[20px] pb-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-semibold text-black text-right">{engineerName}</h2>
            <span className={"px-3 py-1 rounded-full text-xs " + (statusColors[report.status] || 'bg-gray-100 text-gray-600')}>
              {statusLabels[report.status] || report.status}
            </span>
          </div>

          {engineerMobile && (
            <button
              onClick={handlePhoneClick}
              className="flex items-center gap-2 text-gray-600 mt-3 mb-12"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm">{engineerMobile}</span>
            </button>
          )}

          {!engineerMobile && <div className="h-10 mb-12" />}

          <div className="space-y-4">
            {meetingDateTime && (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">زمان ملاقات:</span>
                  <span className="text-sm text-black">
                    {meetingDateTime.date} • {meetingDateTime.time}
                  </span>
                </div>
                <div className="h-px bg-gray-200" />
              </div>
            )}

            {meetingAddress && (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">آدرس ملاقات:</span>
                  <span className="text-sm text-black text-right max-w-[70%]">
                    {meetingAddress}
                  </span>
                </div>
                <div className="h-px bg-gray-200" />
              </div>
            )}

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">ارگان تحویلی:</span>
                <span className="text-sm text-black">{fullOrganizationTitle}</span>
              </div>
            </div>
          </div>

          <StampedFilesSection report={report} />
        </div>

        <div className="px-[30px] pl-[20px] pb-8 pt-4 border-t border-gray-100">
          <Button 
            className="w-full h-14 bg-black text-white rounded-xl text-base font-medium"
            onClick={handleDownload}
            disabled={isDownloading}
          >
            <Download className="w-5 h-5 ml-2" />
            {isDownloading ? 'در حال دانلود...' : 'دانلود گزارش'}
          </Button>
        </div>
      </div>
    </div>
  );
}
