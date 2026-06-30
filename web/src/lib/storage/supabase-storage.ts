import { createClient } from '@/lib/supabase/server';

/**
 * Supabase Storage upload utility — server-side only.
 * Use for assets that benefit from Supabase RLS policies (e.g. private files).
 * For large public files, prefer R2 (lib/storage/r2.ts).
 */

/**
 * Upload a file to Supabase Storage.
 * @returns The public URL of the uploaded file.
 */
export async function uploadToSupabaseStorage(params: {
  bucket:      string;
  path:        string;       // e.g. 'avatars/user-id.jpg'
  file:        Uint8Array | Blob;
  contentType: string;
  upsert?:     boolean;
}): Promise<string> {
  const supabase = await createClient();

  const { error } = await supabase.storage
    .from(params.bucket)
    .upload(params.path, params.file, {
      contentType: params.contentType,
      upsert:      params.upsert ?? true,
    });

  if (error) throw new Error(`Storage upload failed: ${error.message}`);

  const { data } = supabase.storage.from(params.bucket).getPublicUrl(params.path);
  return data.publicUrl;
}

/**
 * Delete a file from Supabase Storage.
 */
export async function deleteFromSupabaseStorage(bucket: string, path: string): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.storage.from(bucket).remove([path]);
  if (error) throw new Error(`Storage delete failed: ${error.message}`);
}
