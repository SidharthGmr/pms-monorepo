'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

type Theme =
  | 'dark'
  | 'light'
  | 'system'
  | 'red'
  | 'green'
  | 'blue'
  | 'teal'
  | 'pink'
  | 'indigo'
  | 'amber'
  | 'graphite'
  | 'sunset'
  | 'royal'
  | 'ocean'
  | 'forest'
  | 'berry'
  | 'midnight'
  | 'citrus';

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
};

type ThemeProviderState = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

const initialState: ThemeProviderState = {
  theme: 'system',
  setTheme: () => null,
};

// eslint-disable-next-line @typescript-eslint/naming-convention
const ThemeProviderContext = createContext<ThemeProviderState>(initialState);

export function ThemeProvider({ children, defaultTheme = 'system', storageKey = 'theme', ...props }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem(storageKey) as Theme) || defaultTheme;
    }

    return defaultTheme;
  });

  useEffect(() => {
    const root = window.document.documentElement;

    root.classList.remove(
      'light',
      'dark',
      'red',
      'green',
      'blue',
      'teal',
      'pink',
      'indigo',
      'amber',
      'graphite',
      'sunset',
      'royal',
      'ocean',
      'forest',
      'berry',
      'midnight',
      'citrus'
    );

    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

      root.classList.add(systemTheme);
      return;
    }

    root.classList.add(theme);
  }, [theme]);

  // Memoised so a parent re-render (e.g. a session refresh) doesn't hand every useTheme
  // consumer a new context value and re-render them all.
  const value = useMemo(
    () => ({
      theme,
      setTheme: (next: Theme) => {
        localStorage.setItem(storageKey, next);
        setTheme(next);
      },
    }),
    [theme, storageKey]
  );

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);

  if (context === undefined) throw new Error('useTheme must be used within a ThemeProvider');

  return context;
};
