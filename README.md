# ریپورت پلاس | کارپردازی

پنل مدیریت کارپردازی برای اپراتورها - ساخت شده با Next.js 16

## 📋 فهرست مطالب

- [معماری پروژه](#معماری-پروژه)
- [ساختار پروژه](#ساختار-پروژه)
- [جریان داده](#جریان-داده)
- [راه‌اندازی پروژه](#راه‌اندازی-پروژه)
- [دستورالعمل‌های نوشتن کد](#دستورالعمل‌های-نوشتن-کد)
- [تکنولوژی‌های استفاده شده](#تکنولوژی‌های-استفاده-شده)
- [استراتژی پیاده‌سازی](#استراتژی-پیاده‌سازی)

---

## 🏗️ معماری پروژه

### لایه‌بندی پروژه

```
┌─────────────────────────────────────────────────────────┐
│                     Presentation Layer                    │
│  (Components, Pages, UI Elements, Client Components)    │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│                      Business Logic                      │
│  (Features, Hooks, Context Providers, Use Cases)        │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│                       Data Layer                         │
│  (API Clients, React Query, Local Storage)              │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│                      External APIs                       │
│  (Backend REST APIs)                                    │
└─────────────────────────────────────────────────────────┘
```

### الگوی معماری: Feature-Sliced Design (ساده‌شده)
هر فیچر مستقل است و شامل:
- `api/` - تماس‌های API
- `components/` - کامپوننت‌های مختص آن فیچر
- `hooks/` - هوک‌های React مختص آن فیچر
- `types/` - تعاریف TypeScript
- `constants/` - مقادیر ثابت
- `utils/` - توابع کمکی

---

## 📁 ساختار پروژه

```
reportman/
├── public/                          # فایل‌های استاتیک
│   ├── fonts/                       # فونت‌ها (Yekan Bakh)
│   ├── icons/                       # آیکون‌ها
│   ├── manifest.json                # تنظیمات PWA
│   └── logo.svg                     # لوگو
│
├── src/
│   ├── app/                         # App Router Next.js
│   │   ├── layout.tsx               # Layout ریشه
│   │   ├── page.tsx                 # صفحه اصلی
│   │   ├── globals.css              # استایل‌های گلوبال
│   │   ├── login/                   # صفحه لاگین
│   │   │   └── page.tsx
│   │   └── orders/                  # صفحات مربوط به سفارشات
│   │       ├── page.tsx
│   │       └── [id]/
│   │           └── page.tsx
│   │
│   ├── components/                  # کامپوننت‌های عمومی
│   │   └── ui/                      # کامپوننت‌های شادسی‌ان
│   │       ├── button.tsx
│   │       ├── toaster.tsx
│   │       └── ...
│   │
│   ├── features/                    # فیچرهای اصلی (Feature-Driven)
│   │   ├── auth/                    # احراز هویت
│   │   │   ├── api/
│   │   │   │   └── auth.api.ts      # توابع API احراز هویت
│   │   │   ├── components/
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   └── SplashScreen.tsx
│   │   │   ├── providers/
│   │   │   │   └── AuthProvider.tsx # Context Provider
│   │   │   ├── schemas/
│   │   │   │   └── auth.schema.ts   # Zod Schemas
│   │   │   └── types/
│   │   │       └── auth.types.ts    # تعاریف TypeScript
│   │   │
│   │   ├── reports/                 # مدیریت گزارشات
│   │   │   ├── api/
│   │   │   │   └── reports.api.ts
│   │   │   ├── components/
│   │   │   │   ├── reports-list.tsx
│   │   │   │   ├── report-card.tsx
│   │   │   │   ├── reports-filter-sheet.tsx
│   │   │   │   ├── report-detail-sheet.tsx
│   │   │   │   └── ...
│   │   │   ├── hooks/
│   │   │   │   ├── use-reports.ts
│   │   │   │   ├── use-stamped-files.ts
│   │   │   │   └── use-debounce.ts
│   │   │   ├── types/
│   │   │   │   └── reports.types.ts
│   │   │   ├── constants/
│   │   │   │   └── reports.constants.ts
│   │   │   └── utils/
│   │   │       └── date.utils.ts
│   │   │
│   │   └── orders/                  # مدیریت سفارشات
│   │       ├── api/
│   │       │   └── orders.api.ts
│   │       ├── hooks/
│   │       │   ├── use-orders.ts
│   │       │   └── use-order-detail.ts
│   │       └── types/
│   │           └── orders.types.ts
│   │
│   ├── lib/                         # کتابخانه‌های کمکی
│   │   ├── api-client.ts            # تنظیمات Axios و Interceptors
│   │   └── utils.ts                 # توابع کمکی عمومی
│   │
│   └── providers/                   # Providers ریشه
│       ├── app-provider.tsx         # ترکیب همه Providers
│       └── query-provider.tsx       # React Query Provider
│
├── .gitignore
├── next.config.ts                   # تنظیمات Next.js + PWA
├── package.json
├── tsconfig.json
├── tailwind.config.js               # (در postcss.config.mjs)
└── postcss.config.mjs
```

---

## 🔄 جریان داده

### ۱. احراز هویت

```
1. کاربر فرم لاگین را پر می‌کند
   ↓
2. LoginForm → authApi.signIn()
   ↓
3. apiClient (Axios) → POST /api/auth/sign-in
   ↓
4. API پاسخ می‌دهد (accessToken + user)
   ↓
5. authApi.storeAuthData() → localStorage
   ↓
6. AuthProvider → update state
   ↓
7. کاربر به صفحه اصلی هدایت می‌شود
```

### ۲. دریافت گزارشات

```
1. ReportsListContainer mounts
   ↓
2. useReports() is called
   ↓
3. React Query → reportsApi.getReports()
   ↓
4. apiClient → GET /api/report-transcript
   ↓
5. Interceptor adds Authorization header
   ↓
6. داده‌ها از API دریافت می‌شوند
   ↓
7. React Query → caches data
   ↓
8. UI با داده‌های جدید آپدیت می‌شود
```

### ۳. مدیریت خطای 401 (Unauthorized)

```
API returns 401
   ↓
apiClient response interceptor
   ↓
authApi.clearAuthData() → localStorage پاک می‌شود
   ↓
window.location.href = '/login'
   ↓
AuthProvider detects change → user is logged out
```

---

## 🚀 راه‌اندازی پروژه

### پیش‌نیازها

- Node.js نسخه 20+
- npm, yarn, pnpm یا bun
- Git

### مراحل نصب

1. **کلون کردن پروژه**
   ```bash
   git clone <repository-url>
   cd reportman
   ```

2. **نصب وابستگی‌ها**
   ```bash
   npm install
   ```

3. **تنظیم متغیرهای محیطی**
   فایل `.env.local` در ریشه پروژه بسازید:
   ```env
   NEXT_PUBLIC_API_URL=https://your-api-url.com
   ```

4. **اجرای پروژه در حالت توسعه**
   ```bash
   npm run dev
   ```
   پروژه در `http://localhost:3000` اجرا می‌شود.

### دستورات مفید

| دستور | توضیحات |
|--------|---------|
| `npm run dev` | اجرا در حالت توسعه |
| `npm run build` | ساخت برای محیط پروداکشن |
| `npm run start` | اجرای نسخه پروداکشن |
| `npm run lint` | بررسی کد با ESLint |

### اشتراک‌گذاری محلی با ngrok

برای اینکه دیگران بتوانند به نسخه محلی شما دسترسی داشته باشند:

1. نصب ngrok:
   ```bash
   brew install ngrok
   ```

2. اجرای پروژه:
   ```bash
   npm run dev
   ```

3. در ترمینال جدید:
   ```bash
   ngrok http 3000
   ```

4. در صورت بلاک شدن توسط macOS:
   - به System Settings → Privacy & Security بروید
   - پایین صفحه، "Allow Anyway" را بزنید

---

## 📝 دستورالعمل‌های نوشتن کد

### ۱. کامپوننت‌ها (Components)

#### Client vs Server Components
- **Server Component**: کامپوننت پیش‌فرض Next.js - از `use client` استفاده نکنید
  - استفاده برای: صفحات، layout، کامپوننت‌های بدون state/interactivity
- **Client Component**: حتماً در ابتدا `'use client';` بنویسید
  - استفاده برای: کامپوننت‌های با state، event handlers، هوک‌های React

#### نام‌گذاری کامپوننت‌ها
- از PascalCase استفاده کنید: `ReportCard`, `LoginForm`
- برای کامپوننت‌های عمومی: `Button`, `Toaster`
- برای کامپوننت‌های مختص فیچر: [Feature][ComponentName]

#### ساختار یک کامپوننت Client

```tsx
'use client';

import { useState, useEffect } from 'react';
import { useSomeHook } from '../hooks/use-some-hook';
import { someApi } from '../api/some.api';
import type { SomeType } from '../types/some.types';

interface MyComponentProps {
  prop1: string;
  prop2: number;
  onAction?: () => void;
}

export function MyComponent({ prop1, prop2, onAction }: MyComponentProps) {
  const [state, setState] = useState<SomeType | null>(null);

  useEffect(() => {
    // اثر جانبی
  }, []);

  const handleClick = () => {
    onAction?.();
  };

  return (
    <div onClick={handleClick}>
      {prop1}
    </div>
  );
}
```

### ۲. API Layer

#### ساختار فایل API
```typescript
import apiClient from '../../../lib/api-client';
import type { SomeType, SomeResponse } from '../types/some.types';

export const someApi = {
  // هر متد یک عمل انجام می‌دهد
  getSomething: async (param: string): Promise<SomeResponse> => {
    const { data } = await apiClient.get<SomeResponse>('/api/some-endpoint', {
      params: { param },
    });
    return data;
  },

  createSomething: async (payload: SomeType): Promise<SomeResponse> => {
    const { data } = await apiClient.post<SomeResponse>('/api/some-endpoint', payload);
    return data;
  },
};
```

#### استفاده از apiClient
- در تمام تماس‌های API از `apiClient` استفاده کنید (نه مستقیماً axios)
- Interceptors به طور خودکار توکن را اضافه می‌کنند و خطای 401 را مدیریت می‌کنند

### ۳. React Query (Hooks)

#### ساختار یک Hook
```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { someApi } from '../api/some.api';

// برای دریافت داده
export function useSomething(param?: string) {
  return useQuery({
    queryKey: ['something', param], // کلید منحصر به فرد
    queryFn: () => someApi.getSomething(param!),
    enabled: !!param, // فقط زمانی اجرا شود که param موجود باشد
  });
}

// برای تغییر داده (POST/PUT/DELETE)
export function useCreateSomething() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: someApi.createSomething,
    onSuccess: () => {
      // cache را invalidate می‌کنیم تا داده‌ها آپدیت شوند
      queryClient.invalidateQueries({ queryKey: ['something'] });
    },
  });
}
```

#### Query Key Convention
- `[resource-type, filters/params]`
- مثال: `['reports', { status: 'approved', page: 1 }]`

### ۴. Type Definitions

- تمام تعاریف تایپ را در فایل `types/` مربوط به فیچر قرار دهید
- برای API Responses و Request Payloads تایپ جدا تعریف کنید
- از `type` یا `interface` به طور یکسان استفاده کنید (ساختار یکپارچه)

```typescript
// مثال
export interface User {
  id: number;
  username: string;
  city: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}
```

### ۵. Styling با Tailwind CSS

- فقط از utility classes استفاده کنید
- برای کلاس‌های تکراری از `@layer components` استفاده کنید (در globals.css)
- از className‌های تو در تو برای ریسپانسیو استفاده کنید

```tsx
// ✅ خوب
<button className="w-full h-[48px] bg-black text-white rounded-[8px] text-sm font-medium">
  دکمه
</button>

// ❌ بد (بدون توضیح)
<button className="w-full h-12 bg-black text-white rounded-lg text-sm font-medium">
  دکمه
</button>
```

### ۶. Git Commit Convention

```
<type>(<scope>): <description>

Type:
- feat: فیچر جدید
- fix: رفع باگ
- refactor: بازنویسی کد بدون تغییر رفتار
- style: تغییرات فرمت (formatting)
- docs: تغییرات داکیومنت
- test: اضافه/اصلاح تست
- chore: تغییرات مربوط به build/tooling

مثال:
feat(reports): اضافه کردن فیلتر تاریخ به لیست گزارشات
fix(auth): رفع مشکل خروج از حساب کاربری
docs(readme): آپدیت README با دستورالعمل‌های جدید
```

---

## 🛠️ تکنولوژی‌های استفاده شده

| تکنولوژی | نسخه | توضیحات |
|-----------|-------|---------|
| Next.js | 16.2.7 | فریم‌ورک React |
| React | 19.2.4 | کتابخانه UI |
| TypeScript | 5+ | تایپ‌سیستم |
| Tailwind CSS | 4 | CSS Framework |
| TanStack React Query | 5.101.0 | مدیریت state سرور |
| Axios | 1.17.0 | HTTP Client |
| Zod | 4.4.3 | Schema Validation |
| React Hook Form | 7.77.0 | مدیریت فرم |
| React Multi Date Picker | 4.5.2 | انتخاب‌گر تاریخ (Persian) |
| @ducanh2912/next-pwa | 10.2.9 | PWA Support |
| shadcn/ui | 4.10.0 | کامپوننت‌های UI |
| Lucide React | 1.17.0 | آیکون‌ها |

---

## 🎯 استراتژی پیاده‌سازی

### ۱. مدیریت State
- **Server State**: با React Query مدیریت می‌شود (cache, background refetch, stale time)
- **Client State**:
  - Local state (useState) - برای state محدود به یک کامپوننت
  - Context API (AuthProvider) - برای state گلوبال مثل احراز هویت
  - **NO REDUX** - پروژه به Redux نیازی ندارد

### ۲. State Management Settings (React Query)
```typescript
{
  staleTime: 60 * 1000,        // داده بعد از ۱ دقیقه "کهنه" می‌شود
  gcTime: 5 * 60 * 1000,       // بعد از ۵ دقیقه از cache حذف می‌شود
  retry: 1,                     // در صورت خطا ۱ بار دوباره امتحان می‌کند
  refetchOnWindowFocus: false,  // با برگشت به تب، refresh نمی‌شود
}
```

### ۳. Authentication Strategy
- Token-Based Authentication
- Access Token در localStorage ذخیره می‌شود
- در هر درخواست، توکن در Authorization Header اضافه می‌شود
- در صورت خطای 401، کاربر به صورت خودکار خارج می‌شود

### ۴. PWA Support
- با `@ducanh2912/next-pwa` فعال شده
- فقط در Production Mode فعال است (در Development خاموش)
- Service Worker صفحات را کش می‌کند
- وقتی اینترنت برگردد، صفحه به صورت خودکار رفرش می‌شود

### ۵. Error Handling
- API Errors: توسط React Query مدیریت می‌شوند
- Global Errors: با Toast نمایش داده می‌شوند
- 401 Errors: توسط Axios Interceptor مدیریت می‌شوند

---

## 🔍 نکات مهم برای توسعه‌دهندگان جدید

### قبل از شروع کار
1. این README را کامل بخوانید
2. ساختار پروژه را درک کنید
3. فیچرهای موجود را بررسی کنید
4. دستورالعمل‌های کد را رعایت کنید

### هنگام توسعه فیچر جدید
1. یک دایرکتوری در `src/features/` بسازید
2. برای هر بخش (api, components, hooks, types) فایل جدا بسازید
3. از الگوهای موجود در فیچرهای دیگر پیروی کنید
4. قبل از commit، `npm run lint` را اجرا کنید

### در صورت سوال
- کدهای موجود را بررسی کنید (بیشتر سوالات در کد پاسخ داده شده‌اند)
- ساختار فیچرهای `auth` و `reports` را مطالعه کنید

---

## 📞 پشتیبانی

برای سوالات و مشکلات، با تیم توسعه تماس بگیرید.

---

**آخرین آپدیت**: ژوئن 2026
**نگهدارنده**: تیم توسعه Report Plus
