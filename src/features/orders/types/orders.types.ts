
// src/features/orders/types/orders.types.ts

/** وضعیت‌های ممکن یه کارپردازی */
export type OrderStatus =
  | 'draft'       // پیش نویس
  | 'created'     // ایجاد شده
  | 'in_progress' // در حال کارپردازی
  | 'delivered';  // تحویل داده شده

/** مدل داده یه کارپردازی */
export interface Order {
  id: string;
  title: string;
  engineerName: string;
  engineerPhone: string;
  city: string;
  meetingAddress: string;
  meetingDateTime: string;
  organization: string; // ارگان مهر زدن
  ownerName: string;
  createdAt: string;
  updatedAt: string;
  reportFileUrl: string;
  stampedFileUrls: string[]; // تصاویر آپلود شده مهر
  status: OrderStatus;
}

/** Response پاگینیشن لیست */
export interface OrdersListResponse {
  data: Order[];
  total: number;
  page: number;
  pageSize: number;
}

/** فیلترهای قابل ارسال به API */
export interface OrdersFilters {
  sortOrder?: 'newest' | 'oldest';
  city?: string;
  dateFrom?: string;
  dateTo?: string;
  status?: OrderStatus;
  organization?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}