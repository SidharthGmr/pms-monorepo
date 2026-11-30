'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { APP_NAV_LINKS, BRAND } from '@/data/theme.config';
import { dashboardPathFor } from '@/hooks/use-role-base-redirection';
import useGetCurrentUser from '@/hooks/useGetCurrentUser';
import { LayoutDashboard, Menu, UserPlus } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import HeaderTopBar from './HeaderTopBar';

export default function Header() {
  const { currentUser, status, isAuthenticated } = useGetCurrentUser();
  const dashboardHref = dashboardPathFor(currentUser?.role ? [currentUser.role] : []);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur">
        <HeaderTopBar />
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center" title={BRAND.name}>
            {/* Declared at display size (~36px tall) so next/image serves a small candidate
                instead of the 1080w+ ones the old 960x223 declaration selected. Only the
                light logo is preloaded; the dark one is hidden on first paint for most. */}
            <Image src="/logo-full.png" alt={BRAND.name} width={155} height={36} priority className="h-8 w-auto object-contain sm:h-9 dark:hidden" />
            <Image
              src="/logo-full-light.png"
              alt={BRAND.name}
              width={155}
              height={36}
              className="hidden h-8 w-auto object-contain sm:h-9 dark:block"
            />
          </Link>

          <div className="ml-auto flex items-center gap-1">
            <nav className="hidden items-center gap-7  md:flex">
              {APP_NAV_LINKS.map((link) => (
                <Link key={link.label} href={link.href} className="text-md font-medium text-foreground transition-colors hover:text-secondary">
                  {link.label}
                </Link>
              ))}

              <>
                {status === 'loading' ? (
                  <span aria-hidden className="h-10 w-28 animate-pulse rounded-md bg-muted" />
                ) : isAuthenticated ? (
                  <Button asChild icon={LayoutDashboard} iconPlacement="left">
                    <Link href={dashboardHref}>Dashboard</Link>
                  </Button>
                ) : (
                  <>
                    {/* <Button asChild variant={isAuthenticated ? 'ghost' : 'default'} icon={isAuthenticated ? LogIn : UserPlus} iconPlacement="left">
                    <Link href={isAuthenticated ? '/login' : 'dashboardHref'}>{isAuthenticated ? 'Log in' : 'Dashboard'}</Link>
                  </Button> */}

                    <Button asChild variant="secondary" icon={UserPlus} iconPlacement="left">
                      <Link href="/sign-up">Get Started</Link>
                    </Button>
                  </>
                )}
              </>
            </nav>
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="Open menu">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[280px]">
                  <SheetTitle className="sr-only">Menu</SheetTitle>
                  <nav className="mt-8 flex flex-col gap-1">
                    {[...APP_NAV_LINKS, { label: 'Contact', href: '/contact-us' }].map((link) => (
                      <SheetClose asChild key={link.label}>
                        <Link href={link.href} className="rounded-md px-3 py-2.5 text-sm font-medium hover:bg-muted">
                          {link.label}
                        </Link>
                      </SheetClose>
                    ))}
                  </nav>

                  <div className="mt-4 border-t border-border pt-4">
                    {status === 'loading' ? (
                      <span aria-hidden className="block h-10 w-full animate-pulse rounded-lg bg-muted" />
                    ) : (
                      <Link
                        href={isAuthenticated ? dashboardHref : '/sign-up'}
                        className="flex items-center gap-2 rounded-md bg-primary/10 px-3 py-2.5 text-sm font-semibold text-primary hover:bg-primary/15"
                      >
                        {isAuthenticated ? <LayoutDashboard className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
                        {isAuthenticated ? 'Dashboard' : 'Sign up'}
                      </Link>
                    )}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {/* <form onSubmit={submitSearch} className="relative mx-auto hidden w-full max-w-xl md:block" role="search">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search products, SKUs or brands…"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              className="h-11 rounded-full border-border bg-muted/40 pl-10 pr-24"
              aria-label="Search products"
            />
            <Button type="submit" size="sm" className="absolute right-1.5 top-1/2 h-8 -translate-y-1/2 rounded-full px-4 text-xs font-semibold">
              Search
            </Button>
          </form> */}
        </div>

        {/* <div className="hidden border-t border-border md:block">
          <nav className="mx-auto flex h-11 max-w-7xl items-center gap-6 px-4 text-sm sm:px-6 lg:px-8">
            {NAV_LINKS.map((link) =>
              link.href.startsWith('/') ? (
                <Link key={link.label} href={link.href} className="font-medium text-muted-foreground transition-colors hover:text-foreground">
                  {link.label}
                </Link>
              ) : (
                <a key={link.label} href={link.href} className="font-medium text-muted-foreground transition-colors hover:text-foreground">
                  {link.label}
                </a>
              )
            )}
          </nav>
        </div> */}
      </header>
    </>
  );
}
