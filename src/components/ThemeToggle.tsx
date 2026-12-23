import { Moon, Sun } from 'lucide-react';
import { setTheme, useTheme } from '../utils/theme';

/** Switches between light and dark; shows the theme a click would switch to. */
function ThemeToggle({ className = '' }: { className?: string }) {
  const theme = useTheme();
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      className={`inline-flex items-center justify-center w-10 h-10 rounded-full text-gray-600 hover:text-crimson hover:bg-gray-100 transition-colors ${className}`}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
    >
      {theme === 'dark' ? <Sun className="w-5 h-5" aria-hidden="true" /> : <Moon className="w-5 h-5" aria-hidden="true" />}
    </button>
  );
}

export default ThemeToggle;
