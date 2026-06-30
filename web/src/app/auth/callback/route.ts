import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { type NextRequest } from 'next/server';

/**
 * Supabase auth callback handler.
 * Exchanges the ?code= param for a session and redirects to the app.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const next = searchParams.get('next') ?? '/app/dashboard';

  if (code) {
    const supabase = await createClient();
    await supabase.auth.exchangeCodeForSession(code);
  }

  redirect(next);
}
