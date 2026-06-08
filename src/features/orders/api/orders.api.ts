
import apiClient from '../../../lib/api-client';
import type { Order, OrdersFilters, OrdersListResponse } from '../types/orders.types';

export const ordersApi = {
  /** دریافت لیست کارپردازی‌ها با فیلتر و پاگینیشن */
  getOrders: async (filters: OrdersFilters): Promise<OrdersListResponse> => {
    const { data } = await apiClient.get<OrdersListResponse>('/orders', {
      params: filters,
    });
    return data;
  },

  /** دریافت جزییات یه کارپردازی */
  getOrderById: async (id: string): Promise<Order> => {
    const { data } = await apiClient.get<Order>(`/orders/${id}`);
    return data;
  },

  /** آپلود تصاویر مهر شده */
  uploadStampedImages: async (orderId: string, files: File[]): Promise<Order> => {
    const formData = new FormData();
    files.forEach((file) => formData.append('images', file));

    const { data } = await apiClient.post<Order>(
      `/orders/${orderId}/stamped-images`,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    );
    return data;
  },

  /** حذف یه تصویر مهر شده */
  deleteStampedImage: async (orderId: string, imageUrl: string): Promise<void> => {
    await apiClient.delete(`/orders/${orderId}/stamped-images`, {
      data: { imageUrl },
    });
  },
};