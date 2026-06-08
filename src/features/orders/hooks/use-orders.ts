
import { useQuery } from '@tanstack/react-query';
import { ordersApi } from '../api/orders.api';
import type { OrdersFilters } from '../types/orders.types';

/**
 * این Hook تمام منطق data fetching لیست رو کپسوله میکنه.
 * کامپوننت‌ها فقط این Hook رو صدا میزنن، کاری به API ندارن.
 */
export function useOrders(filters: OrdersFilters) {
  return useQuery({
    // queryKey: یه آرایه unique که داده رو در cache شناسایی میکنه
    // وقتی filters عوض میشه، query به صورت خودکار دوباره اجرا میشه
    queryKey: ['orders', filters],
    queryFn: () => ordersApi.getOrders(filters),
    placeholderData: (previousData) => previousData, // جلوگیری از flicker هنگام تغییر صفحه
  });
}