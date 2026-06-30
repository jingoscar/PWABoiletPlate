'use client';

import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme } from '@/components/providers/ThemeProvider';

const OPTIONS = [
  { value: 'light',  icon: Sun,     label: 'Light' },
  { value: 'dark',   icon: Moon,    label: 'Dark' },
  { value: 'system', icon: Monitor, label: 'System' },
] as const;

/**
 * Three-way theme toggle (light / dark / system).
 * Cycles through options on each click for compactness.
 */
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const current = OPTIONS.find(o => o.value === theme) ?? OPTIONS[2];
  const Icon = current.icon;

  function cycle() {
    const idx  = OPTIONS.findIndex(o => o.value === theme);
    const next = OPTIONS[(idx + 1) % OPTIONS.length];
    setTheme(next.value);
  }

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={`Theme: ${current.label}. Click to cycle.`}
      className="flex h-11 w-11 items-center justify-center rounded-full text-gray-600 transition-colors hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
    >
      <Icon size={20} />
    </button>
  );
}
