import Link from 'next/link';
import { NotificationBell } from '@/components/layout/NotificationBell';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

/**
 * Fixed top bar — visible on all /app/* pages.
 * Mobile-first: full width, 56px tall, sits above content.
 * Upgrade with a sidebar toggle at md: breakpoint if needed.
 */
export function TopBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 h-14 border-b border-gray-100 bg-white/80 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/80 pt-safe">
      <div className="flex h-full items-center justify-between px-4">
        {/* Logo / brand */}
        <Link href="/app/dashboard" className="text-base font-bold tracking-tight">
          {/* TODO: replace with your logo/name */}
          App
        </Link>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <NotificationBell />
        </div>
      </div>
    </header>
  );
}
