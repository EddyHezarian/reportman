
import apiClient from '../../../lib/api-client';
import type { ReportListFilters, ReportListResponse, StampedFilesResponse, StampedFileGroup } from '../types/reports.types';

export const reportsApi = {
  getReports: async function(filters: ReportListFilters): Promise<ReportListResponse> {
    const params = {
      order: 'DESC' as const,
      sortBy: 'createdAt' as const,
      usePagination: true,
      size: 10,
      page: 1,
      supplierTypes: 'reportplus',
      ...filters,
    };

    const { data } = await apiClient.get<ReportListResponse>('/api/report-transcript', {
      params: params,
    });
    return data;
  },

  downloadFile: async function(filename: string): Promise<Blob> {
    const { data } = await apiClient.get('/api/file/download', {
      params: {
        filename,
        downloadType: 'file',
        fileGroupDownloadType: 'pdf',
      },
      responseType: 'blob',
    });
    return data;
  },

  getStampedFiles: async function(reportTranscriptId: number): Promise<StampedFilesResponse> {
    const { data } = await apiClient.get<StampedFilesResponse>('/api/file-group', {
      params: {
        order: 'DESC' as const,
        reportTranscriptId,
      },
    });
    return data;
  },

  uploadStampedFiles: async function(reportTranscriptId: number, files: File[]): Promise<StampedFileGroup> {
    const formData = new FormData();
    formData.append('type', 'buildingSupervisionReport');
    formData.append('reportTranscriptId', String(reportTranscriptId));
    formData.append('title', 'aproval');
    
    files.forEach((file) => {
      formData.append('files', file);
    });

    const { data } = await apiClient.post<StampedFileGroup>('/api/file-group', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data;
  },
};
