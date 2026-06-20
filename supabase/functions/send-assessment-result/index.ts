// Supabase Edge Function: send-assessment-result
//
// 1. Stores the assessment result in `assessment_results` (service role,
//    bypasses RLS).
// 2. Emails one copy to the user and one to the clinic via Resend.
//
// Deploy:  supabase functions deploy send-assessment-result
// Secrets: supabase secrets set RESEND_API_KEY=... CLINIC_EMAIL=... FROM_EMAIL=...
//   (SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are injected automatically.)
//
// deno-lint-ignore-file no-explicit-any
import { createClient } from 'jsr:@supabase/supabase-js@2';

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY') ?? '';
const CLINIC_EMAIL = Deno.env.get('CLINIC_EMAIL') ?? '';
// Must be a verified Resend sender/domain. Falls back to Resend's sandbox.
const FROM_EMAIL = Deno.env.get('FROM_EMAIL') ?? 'onboarding@resend.dev';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

interface Payload {
  tool_slug: string;
  email?: string | null;
  age: number | null;
  gender?: string | null;
  answers: Record<string, number | null>;
  score: number;
  risk_level: string;
  consent_given?: boolean;
}

async function sendEmail(to: string, subject: string, html: string) {
  if (!RESEND_API_KEY) {
    console.warn('[send-assessment-result] RESEND_API_KEY not set — email skipped.');
    return;
  }
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ from: FROM_EMAIL, to, subject, html }),
  });
  if (!res.ok) {
    console.error('[send-assessment-result] Resend error', await res.text());
  }
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const payload = (await req.json()) as Payload;
    const { tool_slug, email, age, gender, answers, score, risk_level, consent_given } = payload;

    if (!tool_slug) {
      return new Response(JSON.stringify({ error: 'Missing tool_slug' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    const { error: insertError } = await supabase
      .from('assessment_results')
      .insert({ tool_slug, email: email || null, age, gender: gender || null, answers, score, risk_level, consent_given: !!consent_given });

    if (insertError) {
      console.error('[send-assessment-result] insert error', insertError);
      return new Response(JSON.stringify({ error: 'Could not save result' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Email to the user — only if they chose to provide one.
    if (email) {
      const userHtml = `
        <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; color: #2d2d2d;">
          <h2 style="color:#6b4e9e;">Your Screening Result</h2>
          <p>Thank you for completing the <strong>${tool_slug.toUpperCase()}</strong> screening.</p>
          <p><strong>Score:</strong> ${score}<br/>
             <strong>Result:</strong> ${risk_level}${age ? `<br/><strong>Age:</strong> ${age}` : ''}${gender ? `<br/><strong>Gender:</strong> ${gender}` : ''}</p>
          <p style="font-size:13px;color:#777;">This screening is for informational purposes only and is
          not a medical diagnosis. If you have concerns, please consider booking a consultation.</p>
        </div>`;
      await sendEmail(email, 'Your screening result', userHtml);
    }

    // Email to the clinic
    if (CLINIC_EMAIL) {
      const clinicHtml = `
        <div style="font-family: sans-serif; color:#2d2d2d;">
          <h3>New assessment submitted</h3>
          <ul>
            <li><strong>Tool:</strong> ${tool_slug}</li>
            <li><strong>Email:</strong> ${email || 'not provided'}</li>
            <li><strong>Age:</strong> ${age ?? 'n/a'}</li>
            <li><strong>Gender:</strong> ${gender ?? 'n/a'}</li>
            <li><strong>Score:</strong> ${score}</li>
            <li><strong>Risk level:</strong> ${risk_level}</li>
            <li><strong>Answers:</strong> ${JSON.stringify(answers)}</li>
          </ul>
        </div>`;
      await sendEmail(CLINIC_EMAIL, `New ${tool_slug} assessment (${risk_level})`, clinicHtml);
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('[send-assessment-result] error', err);
    return new Response(JSON.stringify({ error: 'Bad request' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
