import { useQuery } from '@tanstack/react-query';
import { createClient } from '@/lib/supabase/client';
import type { UserProfile } from '@pwa-boilerplate/shared';

/**
 * Returns the currently logged-in user's profile row.
 *
 * Usage:
 *   const { data: profile, isLoading } = useCurrentUser();
 *
 * This is the canonical TanStack Query pattern for this boilerplate —
 * duplicate and adapt for other data shapes.
 */
export function useCurrentUser() {
  return useQuery<UserProfile | null>({
    queryKey: ['currentUser'],
    queryFn:  async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return null;

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error) throw error;
      return data;
    },
    staleTime: 5 * 60 * 1000, // treat profile as fresh for 5 min
  });
}
