import { useEffect, useMemo, useState } from 'react';

export const THEME_STORAGE_KEY = 'redlemon-theme';

export const themes = [
  { id: 'dark', label: 'Dark' },
  { id: 'light', label: 'Light' },
];

const supportedThemeIds = new Set(themes.map((theme) => theme.id));

function getSystemTheme() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'dark';
  }

  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function getStoredTheme() {
  if (typeof window === 'undefined') {
    return null;
  }

  const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
  return supportedThemeIds.has(storedTheme) ? storedTheme : null;
}

export function useThemePreference() {
  const [selectedTheme, setSelectedTheme] = useState(() => getStoredTheme());
  const [systemTheme, setSystemTheme] = useState(() => getSystemTheme());

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: light)');
    const handleChange = (event) => {
      setSystemTheme(event.matches ? 'light' : 'dark');
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const resolvedTheme = selectedTheme ?? systemTheme;

  useEffect(() => {
    if (typeof document === 'undefined') {
      return;
    }

    document.documentElement.dataset.theme = resolvedTheme;
    document.documentElement.style.colorScheme = resolvedTheme;

    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', resolvedTheme === 'light' ? '#f8f4ec' : '#020617');
    }
  }, [resolvedTheme]);

  const updateTheme = (themeId) => {
    if (!supportedThemeIds.has(themeId) || typeof window === 'undefined') {
      return;
    }

    window.localStorage.setItem(THEME_STORAGE_KEY, themeId);
    setSelectedTheme(themeId);
  };

  return useMemo(
    () => ({
      themes,
      selectedTheme,
      resolvedTheme,
      setTheme: updateTheme,
      isUsingSystemTheme: selectedTheme === null,
    }),
    [resolvedTheme, selectedTheme],
  );
}
