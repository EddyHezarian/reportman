# CONTRIBUTING.md

## راهنمای مشارکت در پروژه Report Plus

خوشحالیم که می‌خواهید در توسعه این پروژه مشارکت کنید! این سند به شما کمک می‌کند تا مراحل را به درستی طی کنید.

---

## 📋 پیش‌نیازهای مشارکت

قبل از شروع، مطمئن شوید که:
1. [README.md](./README.md) را کامل خوانده‌اید
2. معماری و ساختار پروژه را درک کرده‌اید
3. دستورالعمل‌های نوشتن کد را مطالعه کرده‌اید

---

## 🚀 مراحل توسعه

### ۱. ساخت یک Branch جدید

همیشه از branch `main` یا `develop` (اگر وجود داشته باشد) یک branch جدید بسازید:

```bash
git checkout main
git pull origin main
git checkout -b feature/your-feature-name
# یا
git checkout -b fix/your-bug-fix
```

#### نام‌گذاری Branch‌ها

| نوع | الگو | مثال |
|-----|------|-------|
| فیچر جدید | `feature/<name>` | `feature/report-export` |
| رفع باگ | `fix/<name>` | `fix/login-error` |
| بازنویسی | `refactor/<name>` | `refactor/api-layer` |
| داکیومنت | `docs/<name>` | `docs/update-readme` |

---

### ۲. توسعه و تغییر کد

- دستورالعمل‌های کد در README.md را رعایت کنید
- از الگوهای موجود در کدbase پیروی کنید
- برای کامپوننت‌های جدید، از ساختار موجود استفاده کنید
- قبل از commit، حتماً lint را اجرا کنید:

```bash
npm run lint
```

---

### ۳. Commit کردن تغییرات

از [Conventional Commits](https://www.conventionalcommits.org/) استفاده کنید:

```
<type>(<scope>): <description>

<body (اختیاری)>

<footer (اختیاری)>
```

#### Type‌ها

- `feat`: فیچر جدید
- `fix`: رفع باگ
- `docs`: تغییرات داکیومنت
- `style`: تغییرات فرمت (بدون تغییر منطق)
- `refactor`: بازنویسی کد
- `perf`: بهبود عملکرد
- `test`: اضافه/اصلاح تست
- `chore`: تغییرات build/tooling

#### مثال‌های خوب

```bash
# ✅ خوب
git commit -m "feat(reports): اضافه کردن امکان خروجی گرفتن از گزارشات"
git commit -m "fix(auth): رفع مشکل منقضی شدن توکن"
git commit -m "docs(readme): آپدیت بخش راه‌اندازی"

# ❌ بد
git commit -m "update code"
git commit -m "fix bug"
git commit -m "changes"
```

---

### ۴. Push کردن و Pull Request

1. تغییرات خود را push کنید:
   ```bash
   git push origin feature/your-feature-name
   ```

2. در GitHub یک Pull Request بسازید:
   - عنوان واضح و مختصری بنویسید
   - توضیح دهید که چه تغییراتی ایجاد شده
   - اگر issue‌ای مربوطه وجود دارد، به آن ارجاع دهید (closes #123)
   - screenshots (در صورت نیاز) اضافه کنید

---

## 📁 ساختار فیچر جدید

وقتی یک فیچر جدید اضافه می‌کنید، این ساختار را دنبال کنید:

```
src/features/your-new-feature/
├── api/
│   └── your-new-feature.api.ts       # تماس‌های API
├── components/
│   ├── YourComponent1.tsx
│   ├── YourComponent2.tsx
│   └── ...
├── hooks/
│   ├── use-your-feature.ts
│   └── ...
├── types/
│   └── your-feature.types.ts         # تعاریف TypeScript
├── constants/
│   └── your-feature.constants.ts     # مقادیر ثابت
└── utils/
    └── your-feature.utils.ts         # توابع کمکی
```

---

## 🎨 دستورالعمل‌های UI/Styling

- از Tailwind CSS و utility classes استفاده کنید
- از رنگ‌ها و متغیرهای تعریف شده در `globals.css` استفاده کنید
- برای RTL، از کلاس‌های Tailwind RTL استفاده کنید
- برای پاسخ‌گویی (responsive)، از breakpoint‌های استاندارد استفاده کنید

---

## 🔍 بررسی کد (Code Review)

تمام Pull Requestها قبل از merge، بررسی می‌شوند. برای اینکه بررسی سریع‌تر انجام شود:

1. کد تمیز و خوانا بنویسید
2. کامنت‌های مفید (در صورت نیاز) اضافه کنید
3. تغییرات را به commit‌های کوچک و منطقی تقسیم کنید
4. توضیحات PR را کامل بنویسید

---

## 🐞 گزارش باگ

اگر باگی پیدا کردید:

1. ابتدا بررسی کنید که آیا قبلاً گزارش شده یا نه
2. یک issue جدید بسازید و این موارد را در آن ذکر کنید:
   - توضیحات واضح از باگ
   - مراحل تکرار مشکل
   - رفتار مورد انتظار
   - screenshots (در صورت امکان)
   - اطلاعات محیطی (مرورگر، سیستم عامل و ...)

---

## 💡 پیشنهاد فیچر جدید

برای پیشنهاد فیچر جدید:

1. یک issue جدید بسازید
2. عنوان واضحی برای آن انتخاب کنید
3. توضیح دهید که فیچر چه مشکل را حل می‌کند
4. اگر ممکن است، یک نمونه یا mockup ارائه دهید

---

## ❓ سوالات

اگر سوالی دارید:
1. ابتدا README.md و این سند را دوباره بخوانید
2. در issues موجود جستجو کنید
3. اگر پاسخ را پیدا نکردید، یک issue جدید بسازید

---

## 🙏 ممنون!

از اینکه به بهبود پروژه کمک می‌کنید، متشکریم! هر مشارکتی، کوچک یا بزرگ، ارزشمند است.

---

**آخرین آپدیت**: ژوئن 2026
