
import { useInfiniteQuery } from '@tanstack/react-query';
import { reportsApi } from '../api/reports.api';
import type { ReportListFilters, ReportListResponse } from '../types/reports.types';

export function useReports(filters?: ReportListFilters) {
  return useInfiniteQuery<ReportListResponse>({
    queryKey: ['reports', filters],
    queryFn: function(args) {
      return reportsApi.getReports({ ...filters, page: args.pageParam as number });
    },
    initialPageParam: 1,
    getNextPageParam: function(lastPage) {
      if (lastPage.page < lastPage.pageCount) {
        return lastPage.page + 1;
      }
      return undefined;
    },
  });
}
