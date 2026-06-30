import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { TopBar } from '@/components/layout/TopBar';
import { BottomNav } from '@/components/layout/BottomNav';

/**
 * Protected app shell layout.
 * Verifies the session server-side; redirects to /login if not authenticated.
 * Renders TopBar + BottomNav around all /app/* pages.
 */
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  return (
    <div className="flex min-h-svh flex-col">
      <TopBar />

      {/* Main scrollable content — padded for fixed top/bottom bars */}
      <main className="flex-1 pt-14 pb-20 md:pb-0">
        {children}
      </main>

      {/* Bottom nav shown on mobile only */}
      <BottomNav className="md:hidden" />
    </div>
  );
}
