'use client';
import { BRAND } from '@/data/theme.config';
import useLogout from '@/hooks/use-logout';
import useGetCurrentUser from '@/hooks/useGetCurrentUser';
import { cn } from '@/lib/utils';
import { LogIn, LogOut, Mail, Phone } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { Button } from '../ui/button';
interface Propstype {
  cssClassNames?: string;
}

export default function HeaderTopBar({ cssClassNames }: Propstype) {
  const { isAuthenticated } = useGetCurrentUser();
  const logout = useLogout();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <>
      <div className={cn('hidden border-b border-border bg-muted/40 py-1.5 text-xs text-muted-foreground md:block', cssClassNames)}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-4">
          <span>{BRAND.utilityMessage}</span>
          <div className="flex items-center gap-1 text-sm">
            <Button asChild icon={Phone} iconPlacement="left" variant={'ghost'} className="text-xs h-5 p-1 text-muted-foreground">
              <Link href={`tel:${BRAND.phone}`}>{BRAND.phone}</Link>
            </Button>
            <Button asChild icon={Mail} iconPlacement="left" variant={'ghost'} className="text-xs h-5 p-1 text-muted-foreground">
              <Link href={`mailto:${BRAND.email}`}>{BRAND.email}</Link>
            </Button>
            {isAuthenticated ? (
              <Button
                type="button"
                icon={LogOut}
                iconPlacement="left"
                variant={'link'}
                loading={loggingOut}
                onClick={handleLogout}
                className="text-xs h-5"
              >
                Log out
              </Button>
            ) : (
              <Button asChild icon={LogIn} iconPlacement="left" variant={'ghost'} className="text-xs h-5 p-1 text-muted-foreground">
                <Link href="/login">Sign In</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
