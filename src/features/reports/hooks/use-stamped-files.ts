
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { reportsApi } from '../api/reports.api';
import { useState, useCallback } from 'react';
import type { StagedFile, StampedFile } from '../types/reports.types';

export function useStampedFiles(reportTranscriptId: number | null) {
  const queryClient = useQueryClient();
  const [stagedFiles, setStagedFiles] = useState<StagedFile[]>([]);

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['stampedFiles', reportTranscriptId],
    queryFn: () => {
      if (!reportTranscriptId) {
        return Promise.resolve({ pageCount: 0, page: 0, size: 0, totalCount: 0, data: [] });
      }
      return reportsApi.getStampedFiles(reportTranscriptId);
    },
    enabled: !!reportTranscriptId,
  });

  const uploadMutation = useMutation({
    mutationFn: (files: File[]) => {
      if (!reportTranscriptId) {
        throw new Error('Report transcript ID is required');
      }
      return reportsApi.uploadStampedFiles(reportTranscriptId, files);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stampedFiles', reportTranscriptId] });
      setStagedFiles([]);
    },
  });

  const addStagedFile = useCallback((file: File) => {
    const newStagedFile: StagedFile = {
      id: Math.random().toString(36).slice(2, 11),
      file,
      name: file.name,
    };
    setStagedFiles(prev => [newStagedFile, ...prev]);
  }, []);

  const removeStagedFile = useCallback((id: string) => {
    setStagedFiles(prev => prev.filter(file => file.id !== id));
  }, []);

  const saveChanges = useCallback(() => {
    if (stagedFiles.length === 0) return;
    const files = stagedFiles.map(stagedFile => stagedFile.file);
    uploadMutation.mutate(files);
  }, [stagedFiles, uploadMutation]);

  const allFiles: (StampedFile | StagedFile)[] = [];
  
  // Add staged files first
  allFiles.push(...stagedFiles);
  
  // Add existing stamped files from API
  if (data?.data) {
    data.data.forEach(group => {
      allFiles.push(...group.files);
    });
  }

  return {
    stampedFiles: data?.data.flatMap(group => group.files) || [],
    stagedFiles,
    allFiles,
    isLoading,
    isError,
    isUploading: uploadMutation.isPending,
    addStagedFile,
    removeStagedFile,
    saveChanges,
    refetch,
  };
}
