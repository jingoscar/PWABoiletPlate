import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, User } from 'lucide-react';

interface BottomNavProps {
  className?: string;
}

const NAV_ITEMS = [
  { href: '/app/dashboard', label: 'Home',    icon: Home },
  { href: '/app/profile',   label: 'Profile', icon: User },
  // TODO: add more nav items here
] as const;

/**
 * Fixed bottom navigation bar — mobile only.
 * Automatically highlights the active route.
 * Min 44×44px hit targets per Apple HIG.
 */
export function BottomNav({ className = '' }: BottomNavProps) {
  const pathname = usePathname();

  return (
    <nav
      className={`fixed inset-x-0 bottom-0 z-40 flex h-16 items-start justify-around border-t border-gray-100 bg-white/90 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/90 pb-safe ${className}`}
      aria-label="Main navigation"
    >
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            className={`flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-0.5 px-4 pt-2 text-xs font-medium transition-colors ${
              active
                ? 'text-gray-900 dark:text-white'
                : 'text-gray-400 dark:text-gray-500'
            }`}
            aria-current={active ? 'page' : undefined}
          >
            <Icon size={22} strokeWidth={active ? 2.5 : 1.75} aria-hidden />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
