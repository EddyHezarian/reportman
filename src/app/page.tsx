
'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '../features/auth/providers/AuthProvider';
import { SplashScreen } from '../features/auth/components/SplashScreen';
import { LoginForm } from '../features/auth/components/LoginForm';
import { ReportsListContainer } from '../features/reports/components/reports-list';

export default function HomePage() {
  const { isLoading, isAuthenticated } = useAuth();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(function() {
    if (!isLoading) {
      const timer = setTimeout(function() {
        setShowSplash(false);
      }, 2000);
      return function() { clearTimeout(timer); };
    }
  }, [isLoading]);

  if (isLoading || showSplash) {
    return <SplashScreen />;
  }

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  return <ReportsListContainer />;
}
