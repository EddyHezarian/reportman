
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ordersApi } from '../api/orders.api';

export function useOrderDetail(orderId: string) {
  const queryClient = useQueryClient();

  /** دریافت جزییات */
  const orderQuery = useQuery({
    queryKey: ['orders', orderId],
    queryFn: () => ordersApi.getOrderById(orderId),
    enabled: !!orderId, // فقط وقتی orderId داریم اجرا بشه
  });

  /** آپلود تصاویر مهر شده */
  const uploadMutation = useMutation({
    mutationFn: (files: File[]) => ordersApi.uploadStampedImages(orderId, files),
    onSuccess: () => {
      // بعد از آپلود موفق، کش این order رو باطل میکنه تا دوباره fetch بشه
      queryClient.invalidateQueries({ queryKey: ['orders', orderId] });
    },
  });

  /** حذف تصویر */
  const deleteMutation = useMutation({
    mutationFn: (imageUrl: string) => ordersApi.deleteStampedImage(orderId, imageUrl),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders', orderId] });
    },
  });

  return {
    order: orderQuery.data,
    isLoading: orderQuery.isLoading,
    isError: orderQuery.isError,
    uploadImages: uploadMutation.mutate,
    isUploading: uploadMutation.isPending,
    deleteImage: deleteMutation.mutate,
    isDeleting: deleteMutation.isPending,
  };
}