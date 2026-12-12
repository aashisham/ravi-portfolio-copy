// Supabase Edge Function: submit-contact
//
// Handles public contact-form submissions:
//   1. (optional) verifies the Cloudflare Turnstile token
//   2. inserts the row with the service role (RLS no longer allows anon insert)
//   3. emails the clinic so submissions aren't missed
//
// Deploy:  supabase functions deploy submit-contact
// Secrets: supabase secrets set TURNSTILE_SECRET_KEY=... CLINIC_EMAIL=... RESEND_API_KEY=... FROM_EMAIL=...
//   (TURNSTILE_SECRET_KEY optional — if unset, verification is skipped.)
//
// deno-lint-ignore-file no-explicit-any
import { createClient } from 'jsr:@supabase/supabase-js@2';

const TURNSTILE_SECRET = Deno.env.get('TURNSTILE_SECRET_KEY') ?? '';
const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY') ?? '';
const CLINIC_EMAIL = Deno.env.get('CLINIC_EMAIL') ?? '';
const FROM_EMAIL = Deno.env.get('FROM_EMAIL') ?? 'onboarding@resend.dev';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });

interface Payload {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  token?: string;
}

async function verifyTurnstile(token: string): Promise<boolean> {
  if (!TURNSTILE_SECRET) return true; // not configured → skip
  if (!token) return false;
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ secret: TURNSTILE_SECRET, response: token }),
  });
  const data = await res.json();
  return Boolean(data.success);
}

// Submissions are untrusted user input — escape before putting them in HTML.
const esc = (s: string | undefined) =>
  (s ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!)
  );

async function emailClinic(p: Payload) {
  if (!RESEND_API_KEY || !CLINIC_EMAIL) return;
  const html = `
    <div style="font-family: sans-serif; color:#2d2d2d;">
      <h3>New contact submission</h3>
      <ul>
        <li><strong>Name:</strong> ${esc(p.name)}</li>
        <li><strong>Email:</strong> ${esc(p.email) || '—'}</li>
        <li><strong>Phone:</strong> ${esc(p.phone)}</li>
        <li><strong>Subject:</strong> ${esc(p.subject)}</li>
      </ul>
      <p style="white-space:pre-wrap;border-left:3px solid #ddd;padding-left:12px;">${esc(p.message)}</p>
    </div>`;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM_EMAIL,
      to: CLINIC_EMAIL,
      ...(p.email ? { reply_to: p.email } : {}),
      subject: `New enquiry: ${p.subject || 'General'} — ${p.name || ''}`,
      html,
    }),
  });
  if (!res.ok) console.error('[submit-contact] Resend error', await res.text());
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const p = (await req.json()) as Payload;

    // Email OR phone is enough: Deep TMS requests (/deeptms) are phone/WhatsApp-first.
    if (!p.name || !p.message || (!p.email && !p.phone)) {
      return json({ error: 'Missing required fields' }, 400);
    }

    if (!(await verifyTurnstile(p.token ?? ''))) {
      return json({ error: 'Verification failed' }, 403);
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    const { error } = await supabase.from('contact_submissions').insert({
      name: p.name,
      email: p.email,
      phone: p.phone,
      subject: p.subject,
      message: p.message,
    });
    if (error) {
      console.error('[submit-contact] insert error', error);
      return json({ error: 'Could not save submission' }, 500);
    }

    await emailClinic(p);
    return json({ success: true });
  } catch (err) {
    console.error('[submit-contact] error', err);
    return json({ error: 'Bad request' }, 400);
  }
});
