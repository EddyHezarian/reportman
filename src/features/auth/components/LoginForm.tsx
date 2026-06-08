
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, type LoginFormData } from '../schemas/auth.schema';
import { authApi } from '../api/auth.api';
import { useAuth } from '../providers/AuthProvider';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { User, Lock, Loader2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { login } = useAuth();
  const router = useRouter();

  const onSubmit = async (data: LoginFormData) => {
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await authApi.signIn(data);
      login({
        accessToken: response.accessToken,
        user: {
          id: response.user.id,
          username: response.user.username,
          city: response.user.city,
        },
      });
      router.push('/');
    } catch (error: any) {
      setErrorMessage(error.response?.data?.message || 'خطا در ورود');
    } finally {
  ~    setIsSubmitting(false);
    }
  };

  const handleSupportClick = () => {
    window.location.href = 'tel:09332783559';
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#FAFAFA]">
      {/* Header */}
      <div className="flex-1 flex flex-col items-center justify-center pb-4">
        <Image
          src="/logo.svg"
          alt="Logo"
          width={88}
          height={88}
        />
        <p className="mt-2 text-2xl font-extrabold text-black">
          کارپردازی ریپورت پلاس
        </p>
      </div>

      {/* Bottom Sheet */}
      <div className="bg-white rounded-t-[45px] shadow-lg shadow-black/80 px-8 pt-8 pb-24 relative">
        {/* Small black bar above the title */}
        <div
          style={{ top: 12 }}
          className="absolute left-1/2 -translate-x-1/2 w-[69px] h-[6px] bg-black rounded-full"
        />

        <h2 className="text-xl font-semibold text-center text-black mt-4 mb-[62px]">
          ورود به حساب کاربری
        </h2>

        {/* Error Snackbar */}
        {errorMessage && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Username Field */}
          <div className="space-y-1">
            <label className="text-sm text-gray-600">نام کاربری</label>
            <div className="relative">
              <input
                {...register('username')}
                type="text"
                placeholder="نام کاربری خود را وارد کنید"
                className="w-full rounded-lg border border-[#B8B8B8] px-4 py-3 pr-12 text-sm text-black placeholder:text-[#B8B8B8] focus:outline-none focus:ring-2 focus:ring-black/20"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <User className="w-6 h-6 text-[#B8B8B8]" />
              </div>
            </div>
            {errors.username && (
              <p className="text-xs text-red-500">{errors.username.message}</p>
            )}
          </div>

          {/* Password Field */}
          <div className="space-y-1">
            <label className="text-sm text-gray-600">رمز عبور</label>
            <div className="relative">
              <input
                {...register('password')}
                type="password"
                placeholder="رمز عبور خود را وارد کنید"
                className="w-full rounded-lg border border-[#B8B8B8] px-4 py-3 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-black/20"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <Lock className="w-6 h-6 text-[#B8B8B8]" />
              </div>
            </div>
            {errors.password && (
              <p className="text-xs text-red-500">{errors.password.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-12 w-full max-w-[281px] mx-auto block bg-black text-white rounded-lg py-3 font-medium flex items-center justify-center gap-2 hover:bg-black/90 transition-colors disabled:opacity-50"
          >
            {isSubmitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              'ورود به حساب'
            )}
          </button>
        </form>

        {/* Floating Support Button */}
        <button
          onClick={handleSupportClick}
          className="absolute bottom-8 left-8 w-[48px] h-[48px] bg-orange-500 rounded-full flex items-center justify-center shadow-lg hover:bg-orange-600 transition-colors"
        >
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
