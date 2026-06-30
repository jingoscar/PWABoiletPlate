/**
 * hello-world — Edge Function template
 *
 * A minimal authenticated edge function. Duplicate this file to add new functions.
 *
 * Deploy: supabase functions deploy hello-world --project-ref <YOUR_PROJECT_ID>
 * Call:   POST /functions/v1/hello-world  (Authorization: Bearer <service_role_key>)
 */

import { createClient } from 'jsr:@supabase/supabase-js@2';

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
);

Deno.serve(async (req: Request) => {
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  // Parse body (optional)
  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {
    // empty body is fine
  }

  // TODO: implement your function logic here
  const result = {
    ok: true,
    message: 'Hello from the edge!',
    echo: body,
    timestamp: new Date().toISOString(),
  };

  return new Response(JSON.stringify(result), {
    headers: { 'Content-Type': 'application/json' },
  });
});
