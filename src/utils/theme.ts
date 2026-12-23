import { useSyncExternalStore } from 'react';

// Light or dark. The page starts in the visitor's system setting; once they use
// the toggle, their choice is stored and wins. index.html applies the same rule
// before first paint, so the page never flashes the wrong theme.
export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
const EVENT = 'themechange';
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
// The visitor's choice this page view, kept even when storage refuses it.
let chosen: Theme | null = null;

const asTheme = (t: string | null): Theme | null => (t === 'dark' || t === 'light' ? t : null);

function stored(): Theme | null {
  if (chosen) return chosen;
  try {
    return asTheme(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export function currentTheme(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function apply(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#171a21' : '#ffffff');
  window.dispatchEvent(new Event(EVENT));
}

export function setTheme(theme: Theme) {
  chosen = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Private browsing can refuse storage; the choice then lasts for this page only.
  }
  apply(theme);
}

// Follow the system setting until the visitor picks a theme themselves.
systemDark.addEventListener('change', (e) => {
  if (!stored()) apply(e.matches ? 'dark' : 'light');
});

// A choice made in another tab of the site applies here too.
window.addEventListener('storage', (e) => {
  if (e.key !== STORAGE_KEY) return;
  chosen = asTheme(e.newValue);
  apply(chosen ?? (systemDark.matches ? 'dark' : 'light'));
});

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

/** The active theme, re-rendering the caller when it changes. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, currentTheme, () => 'light');
}
