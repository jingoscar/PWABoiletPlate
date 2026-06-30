'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { UserProfile } from '@pwa-boilerplate/shared';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

interface ProfileFormProps {
  profile: UserProfile | null;
}

/**
 * Client component — handles profile editing with optimistic feedback.
 * Extend with avatar upload, additional fields, etc.
 */
export function ProfileForm({ profile }: ProfileFormProps) {
  const [fullName, setFullName] = useState(profile?.full_name ?? '');
  const [username, setUsername] = useState(profile?.username ?? '');
  const [bio, setBio]           = useState(profile?.bio ?? '');
  const [loading, setLoading]   = useState(false);
  const [message, setMessage]   = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase
      .from('profiles')
      .update({ full_name: fullName, username, bio })
      .eq('id', user.id);

    setMessage(
      error
        ? { type: 'error',   text: error.message }
        : { type: 'success', text: 'Profile updated.' },
    );
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-4">
      <Input
        label="Full name"
        value={fullName}
        onChange={e => setFullName(e.target.value)}
        placeholder="Your name"
      />
      <Input
        label="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
        placeholder="username"
      />
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium">Bio</label>
        <textarea
          className="min-h-[80px] w-full resize-y rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-gray-400 dark:border-gray-700 dark:bg-gray-900"
          value={bio}
          onChange={e => setBio(e.target.value)}
          placeholder="Tell us about yourself"
          maxLength={160}
        />
      </div>

      {message && (
        <p className={`text-sm ${message.type === 'error' ? 'text-red-500' : 'text-green-600 dark:text-green-400'}`}>
          {message.text}
        </p>
      )}

      <Button type="submit" loading={loading}>
        Save changes
      </Button>
    </form>
  );
}
