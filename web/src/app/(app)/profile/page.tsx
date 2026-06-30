import type { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { ProfileForm } from './ProfileForm';

export const metadata: Metadata = { title: 'Profile' };

/**
 * Profile page — server component fetches the user's profile row,
 * then passes it down to the client-side ProfileForm for editing.
 */
export default async function ProfilePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  return (
    <div className="px-4 py-6">
      <h1 className="mb-6 text-2xl font-bold">Profile</h1>
      <ProfileForm profile={profile} />
    </div>
  );
}
