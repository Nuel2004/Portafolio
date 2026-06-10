import { FiSun, FiMoon } from 'react-icons/fi';
import useTheme from '../hooks/useTheme';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Cambiar tema"
      className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-600 transition-colors duration-300 hover:bg-neutral-200 hover:text-brand-500 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-brand-400"
    >
      {theme === 'dark' ? <FiSun className="h-5 w-5" /> : <FiMoon className="h-5 w-5" />}
    </button>
  );
}
