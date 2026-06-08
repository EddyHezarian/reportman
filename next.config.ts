
import type { NextConfig } from 'next';
import withPWAInit from '@ducanh2912/next-pwa';

const withPWA = withPWAInit({
  dest: 'public',           // service worker در پوشه public ساخته میشه
  disable: process.env.NODE_ENV === 'development', // در dev mode خاموشه
  cacheOnFrontEndNav: true, // صفحات رو cache میکنه
  aggressiveFrontEndNavCaching: true,
  reloadOnOnline: true,     // وقتی اینترنت برگشت، رفرش میکنه
});

const nextConfig: NextConfig = {
  // تنظیمات اضافه Next.js اینجا
  turbopack: {},
};

export default withPWA(nextConfig);