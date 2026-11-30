'use client';

import CommonProps from '@/props/CommonProps';
import { SessionProvider } from 'next-auth/react';

export default function AuthProvider({ children, }: CommonProps) {
  // No refetch on window focus: each focus re-fetched /api/auth/session and re-rendered every
  // session consumer. Token expiry is still handled by TokenRefresher and the 401 retry path.
  return <SessionProvider refetchOnWindowFocus={false}>{children}</SessionProvider>;
}






