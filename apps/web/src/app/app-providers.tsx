'use client';
import { Toaster as SonnerToaster } from '@/components/ui/sonner';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import AuthProvider from '@/context/AuthProvider';
import { ThemeProvider } from '@/context/theme-provider';
import TokenRefresher from '@/context/tokenRefresher';
import { LocaleProvider } from '@/i18n/locale-provider';
import NextTopLoader from 'nextjs-toploader';
import React, { Suspense } from 'react';
import ReactQueryProvider from './ReactQueryProvider';

export default function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NextTopLoader color="#3880b7" showSpinner={false} />
      <ReactQueryProvider>
        <AuthProvider>
          <TokenRefresher />
          <ThemeProvider defaultTheme="system" storageKey="pms-ui-theme">
            <LocaleProvider>
              <TooltipProvider>
                <Suspense>{children}</Suspense>
              </TooltipProvider>
              <Toaster />
              <SonnerToaster position="top-right" closeButton />
            </LocaleProvider>
          </ThemeProvider>
        </AuthProvider>
      </ReactQueryProvider>
    </>
  );
}
