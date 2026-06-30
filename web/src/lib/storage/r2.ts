import { S3Client, PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';

/**
 * Cloudflare R2 upload utility — server-side only (called from Server Actions
 * or Route Handlers, never from Client Components).
 *
 * Required env vars: R2_ACCOUNT_ID, R2_BUCKET_NAME, R2_PUBLIC_URL,
 *                    R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY
 */

function getR2Client() {
  return new S3Client({
    region: 'auto',
    endpoint: `https://${process.env.R2_ACCOUNT_ID!}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId:     process.env.R2_ACCESS_KEY_ID!,
      secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
    },
    // Supress SDK checksum headers not supported by R2
    requestChecksumCalculation:  'WHEN_REQUIRED',
    responseChecksumValidation:  'WHEN_REQUIRED',
  });
}

/**
 * Upload a file buffer to R2.
 * @returns The public URL of the uploaded object.
 */
export async function uploadToR2(params: {
  key:         string;      // e.g. 'avatars/user-id/photo.jpg'
  body:        Uint8Array;
  contentType: string;
}): Promise<string> {
  const r2 = getR2Client();

  await r2.send(new PutObjectCommand({
    Bucket:      process.env.R2_BUCKET_NAME!,
    Key:         params.key,
    Body:        params.body,
    ContentType: params.contentType,
  }));

  return `${process.env.R2_PUBLIC_URL!}/${params.key}`;
}

/**
 * Delete an object from R2 by key.
 */
export async function deleteFromR2(key: string): Promise<void> {
  const r2 = getR2Client();

  await r2.send(new DeleteObjectCommand({
    Bucket: process.env.R2_BUCKET_NAME!,
    Key:    key,
  }));
}

/**
 * Extract the R2 object key from a public URL.
 * Useful when you have stored the public URL and need to delete the object.
 */
export function r2KeyFromUrl(publicUrl: string): string {
  return publicUrl.replace(`${process.env.R2_PUBLIC_URL!}/`, '');
}
