
'use client';

import React, { useRef } from 'react';
import { FileText, Loader2, AlertCircle, FilePlus } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { useStampedFiles } from '../hooks/use-stamped-files';
import { reportsApi } from '../api/reports.api';
import { useToast } from '../../../components/ui/use-toast';
import type { ReportTranscript, StampedFile, StagedFile } from '../types/reports.types';

interface StampedFilesSectionProps {
  report: ReportTranscript;
}

export function StampedFilesSection({ report }: StampedFilesSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const {
    allFiles,
    stagedFiles,
    isLoading,
    isError,
    isUploading,
    addStagedFile,
    removeStagedFile,
    saveChanges,
    refetch,
  } = useStampedFiles(report.id);

  const isStaged = (file: StampedFile | StagedFile): file is StagedFile => {
    return 'file' in file;
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        addStagedFile(files[i]);
      }
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleAddFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileDownload = async (filename: string) => {
    try {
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
        description: 'فایل با موفقیت دانلود شد',
        variant: 'success',
      });
    } catch {
      toast({
        title: 'خطا',
        description: 'دانلود فایل با خطا مواجه شد',
        variant: 'destructive',
      });
    }
  };

  const handleSaveChanges = () => {
    saveChanges();
  };

  return (
    <div className="mt-[48px]">
      <div className="flex items-center gap-2 mb-3">
        <h3 className="text-xs font-semibold text-black">فایل‌های مهر خورده</h3>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="w-6 h-6 animate-spin text-gray-500" />
        </div>
      ) : isError ? (
        <div className="flex flex-col items-center justify-center py-8 gap-2">
          <AlertCircle className="w-8 h-8 text-red-500" />
          <p className="text-sm text-gray-600">خطا در دریافت فایل‌ها</p>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => refetch()}
          >
            تلاش مجدد
          </Button>
        </div>
      ) : allFiles.length === 0 && stagedFiles.length === 0 ? (
        <div className="mt-3">
          <p className="text-sm text-gray-500">هنوز فایلی آپلود نشده است</p>
        </div>
      ) : null}

      <div className="mt-3">
        <div className="flex gap-3 overflow-x-auto pb-2">
          <button
            onClick={handleAddFileClick}
            className="flex-shrink-0 w-[88px] h-[80px] border-2 border-dashed border-black rounded-lg flex flex-col items-center justify-center gap-1 bg-transparent hover:bg-gray-50 transition-colors"
          >
            <FilePlus className="w-5 h-5 text-black" />
            <span className="text-xs font-medium text-black">افزودن فایل</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="hidden"
            onChange={handleFileSelect}
            accept=".pdf,.jpg,.jpeg,.png"
          />

          {allFiles.map((file) => (
            <div
              key={isStaged(file) ? file.id : file.id}
              className="flex-shrink-0 relative w-[88px] h-[80px] border border-gray-200 rounded-lg flex flex-col items-center justify-center bg-white"
            >
              {isStaged(file) && (
                <div className="absolute top-1 left-1 w-2 h-2 bg-orange-500 rounded-full" />
              )}
              <button
                onClick={() => {
                  if (isStaged(file)) {
                    removeStagedFile(file.id);
                  } else {
                      handleFileDownload(file.filename);
                    }
                  }}
                className="flex flex-col items-center justify-center w-full h-full"
              >
                <FileText className="w-6 h-6 text-gray-600 mb-1" />
                <span className="text-xs text-gray-600 text-center px-1 truncate w-full">
                  {isStaged(file) ? file.name : file.filename}
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {stagedFiles.length > 0 && (
        <div className="mt-6">
          <Button
            className="w-full h-[36px] bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm font-medium"
            onClick={handleSaveChanges}
            disabled={isUploading}
          >
            {isUploading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin ml-2" />
                در حال ذخیره‌سازی...
              </>
            ) : (
              'ذخیره‌ی تغییرات'
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
