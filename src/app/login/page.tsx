
'use client';

import { useEffect } from 'react';
import { useAuth } from '../../features/auth/providers/AuthProvider';
import { LoginForm } from '../../features/auth/components/LoginForm';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, router]);

  if (isAuthenticated) {
    return null;
  }

  return <LoginForm />;
}
