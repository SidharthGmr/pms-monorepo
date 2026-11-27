'use client';
import PlanExpiredDialog from '@/components/common/plan-guard/plan-expired-dialog';
import { Toaster as SonnerToaster } from '@/components/ui/sonner';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import AuthProvider from '@/context/AuthProvider';
import { ThemeProvider } from '@/context/theme-provider';
import TokenRefresher from '@/context/tokenRefresher';
import { LocaleProvider } from '@/i18n/locale-provider';
import ReduxStoreProvider from '@/lib/ReduxStoreProvider';
import NextTopLoader from 'nextjs-toploader';
import React, { Suspense } from 'react';
import ReactQueryProvider from './ReactQueryProvider';

export default function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NextTopLoader color="#3880b7" showSpinner={false} />
      <ReactQueryProvider>
        <ReduxStoreProvider>
          <AuthProvider>
            <TokenRefresher />
            <ThemeProvider defaultTheme="system" storageKey="pms-ui-theme">
              <LocaleProvider>
                <TooltipProvider>
                  <Suspense>{children}</Suspense>
                </TooltipProvider>
                <Toaster />
                {/* The media uploaders and useBlobUpload toast through sonner; without this mount those errors are silent. */}
                <SonnerToaster position="top-right" closeButton />
                {/* Blocks the whole app once the store's plan expires; one mount covers every shell. */}
                <PlanExpiredDialog />
              </LocaleProvider>
            </ThemeProvider>
          </AuthProvider>
        </ReduxStoreProvider>
      </ReactQueryProvider>
    </>
  );
}
