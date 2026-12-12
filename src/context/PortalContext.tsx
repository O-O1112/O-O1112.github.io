import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  detectSmartLocale,
  DraftingTheme,
  Locale,
  MotionPreset,
  TRANSLATIONS,
  Translations,
} from '../i18n/translations';

export type PageRoute = 'home' | 'projects' | 'docs' | 'about';

interface RouteState {
  page: PageRoute;
  docSlug: string;
  projectId: string | null;
}

function parseHashRoute(): RouteState {
  if (typeof window === 'undefined') {
    return { page: 'home', docSlug: 'ecosystem-overview', projectId: null };
  }
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { page: 'home', docSlug: 'ecosystem-overview', projectId: null };

  const [segment, param] = raw.split('/');
  if (segment === 'projects') {
    return { page: 'projects', docSlug: 'ecosystem-overview', projectId: param || null };
  }
  if (segment === 'docs') {
    return { page: 'docs', docSlug: param || 'ecosystem-overview', projectId: null };
  }
  if (segment === 'about') {
    return { page: 'about', docSlug: 'ecosystem-overview', projectId: null };
  }
  return { page: 'home', docSlug: 'ecosystem-overview', projectId: null };
}

interface PortalContextValue {
  locale: Locale;
  localeAutoDetected: boolean;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: Translations;
  theme: DraftingTheme;
  toggleTheme: () => void;
  motionPreset: MotionPreset;
  setMotionPreset: (preset: MotionPreset) => void;
  route: RouteState;
  navigate: (page: PageRoute, param?: string) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

const PortalContext = createContext<PortalContextValue | null>(null);

export const PortalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initialLocale = useMemo(() => detectSmartLocale(), []);
  const [locale, setLocaleState] = useState<Locale>(initialLocale.locale);
  const [localeAutoDetected, setLocaleAutoDetected] = useState<boolean>(
    initialLocale.source === 'browser',
  );

  const [theme, setTheme] = useState<DraftingTheme>(() => {
    if (typeof window === 'undefined') return 'paper';
    try {
      return window.localStorage.getItem('oo-drafting-theme') === 'blueprint' ? 'blueprint' : 'paper';
    } catch {
      return 'paper';
    }
  });

  const [motionPreset, setMotionPreset] = useState<MotionPreset>('elastic');
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-drafting-theme', theme);
    try {
      window.localStorage.setItem('oo-drafting-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale === 'zh-TW' ? 'zh-Hant' : 'en';
  }, [locale]);

  useEffect(() => {
    const onHashChange = () => setRoute(parseHashRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    setLocaleAutoDetected(false);
    try {
      window.localStorage.setItem('oo-drafting-lang', next);
    } catch {
      // ignore
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'zh-TW' ? 'en' : 'zh-TW');
  }, [locale, setLocale]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'paper' ? 'blueprint' : 'paper'));
  }, []);

  const navigate = useCallback((page: PageRoute, param?: string) => {
    const hash =
      page === 'home'
        ? '#/'
        : param
          ? `#/${page}/${param}`
          : `#/${page}`;
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    }
    setRoute({
      page,
      docSlug: page === 'docs' ? param || 'ecosystem-overview' : 'ecosystem-overview',
      projectId: page === 'projects' ? param || null : null,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const value = useMemo<PortalContextValue>(
    () => ({
      locale,
      localeAutoDetected,
      setLocale,
      toggleLocale,
      t: TRANSLATIONS[locale],
      theme,
      toggleTheme,
      motionPreset,
      setMotionPreset,
      route,
      navigate,
      searchOpen,
      setSearchOpen,
    }),
    [
      locale,
      localeAutoDetected,
      setLocale,
      toggleLocale,
      theme,
      toggleTheme,
      motionPreset,
      route,
      navigate,
      searchOpen,
    ],
  );

  return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>;
};

export function usePortal(): PortalContextValue {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error('usePortal must be used inside PortalProvider');
  return ctx;
}
