import type { OrganizationType } from '../types/reports.types';

export const ORDER_OPTIONS = [
  { value: 'DESC', label: 'جدیدترین' },
  { value: 'ASC', label: 'قدیمی‌ترین' },
] as const;

export const STATUS_OPTIONS = [
  { value: 'created', label: 'ایجاد شده' },
  { value: 'processing', label: 'در انجام' },
  { value: 'delivered', label: 'تحویل شده' },
] as const;

export const ORGANIZATION_OPTIONS: { value: OrganizationType; label: string }[] = [
  { value: 'municipality', label: 'شهرداری' },
  { value: 'engineeringOrganization', label: 'نظام مهندسی' },
  { value: 'laborDepartment', label: 'اداره کار' },
  { value: 'buildingOwner', label: 'مالک' },
  { value: 'competentExecutor', label: 'مجری' },
  { value: 'other', label: 'سایر' },
] as const;
