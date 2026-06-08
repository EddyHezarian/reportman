
'use client';

import Image from 'next/image';

export function SplashScreen() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#FAFAFA]">
      <Image
        src="/logo.svg"
        alt="Logo"
        width={88}
        height={88}
        priority
      />
      <p className="mt-2 text-2xl font-extrabold text-black">
        کارپردازی ریپورت پلاس
      </p>
    </div>
  );
}
