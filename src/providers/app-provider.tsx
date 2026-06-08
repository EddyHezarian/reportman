
'use client';

import { AuthProvider } from '../features/auth/providers/AuthProvider';
import { QueryProvider } from './query-provider';
import { Toaster } from '../components/ui/toaster';

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <AuthProvider>
        {children}
        <Toaster />
      </AuthProvider>
    </QueryProvider>
  );
}
