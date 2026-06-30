import { createBrowserClient } from '@supabase/ssr';
import type { Database } from '@pwa-boilerplate/shared';

/**
 * Supabase browser client — use inside Client Components and event handlers.
 * Creates a singleton per page load.
 */
export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
