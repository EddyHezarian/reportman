
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { AppProvider } from '../providers/app-provider';

export const metadata: Metadata = {
  title: 'کارپردازی | ریپورت پلاس',
  description: 'پنل مدیریت کارپردازی برای اپراتورها',
  manifest: '/manifest.json',
};


const yekan = localFont({
  src: [
    {
      path: '../../public/fonts/YekanBakhNoEn-Thin.woff2',
      weight: '200',
      style: 'thin',
    },
    {
      path: '../../public/fonts/YekanBakhNoEn-Light.woff2',
      weight: '300',
      style: 'light',
    },    
    {
      path: '../../public/fonts/YekanBakhNoEn-Regular.woff2',
      weight: '400',
      style: 'normal',
    },    
    {
      path: '../../public/fonts/YekanBakhNoEn-SemiBold.woff2',
      weight: '500',
      style: 'semibold',
    },   
    {
      path: '../../public/fonts/YekanBakhNoEn-Bold.woff2',
      weight: '600',
      style: 'bold',
    },  
    {
      path: '../../public/fonts/YekanBakhNoEn-ExtraBold.woff2',
      weight: '700',
      style: 'extraBold',
    }, 
    {
      path: '../../public/fonts/YekanBakhNoEn-Black.woff2',
      weight: '800',
      style: 'black',
    },
    {
      path: '../../public/fonts/YekanBakhNoEn-ExtraBlack.woff2',
      weight: '900',
      style: 'extraBlack',
    },
  ],
  variable: '--font-yekan',
});


export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#000000',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
     <html lang="fa" dir="rtl" className={yekan.variable}>
      <body className="font-yekan">
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}