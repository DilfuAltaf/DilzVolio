/**
 * Contact delivery.
 *
 * Two real paths, never a simulated success:
 * 1. Supabase configured (VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY):
 *    insert the message into `public.contact_messages` through the REST API.
 * 2. Not configured: return a prefilled mailto draft so the visitor can
 *    deliver the message from their own mail client.
 *
 * Only public VITE_ variables are read here; no service-role key ever
 * belongs in this bundle.
 */

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactResult =
  | { status: 'sent' }
  | { status: 'draft'; mailto: string }
  | { status: 'error' };

const env = import.meta.env;

export const CONTACT_EMAIL =
  (env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || 'dilfualtaaf07@gmail.com';

const WHATSAPP_NUMBER = ((env.VITE_WHATSAPP_NUMBER as string | undefined) || '').replace(/\D/g, '');

/** Null when no real number is configured — callers must not render a dead link. */
export const WHATSAPP_URL: string | null = WHATSAPP_NUMBER
  ? `https://wa.me/${WHATSAPP_NUMBER}`
  : null;

const SUPABASE_URL = ((env.VITE_SUPABASE_URL as string | undefined) || '').replace(/\/+$/, '');
const SUPABASE_ANON_KEY = (env.VITE_SUPABASE_ANON_KEY as string | undefined) || '';

export function isContactBackendConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

export function buildMailto(payload: ContactPayload): string {
  const subject = encodeURIComponent(payload.subject);
  const body = encodeURIComponent(`${payload.message}\n\n— ${payload.name}\n${payload.email}`);
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

export async function submitContactMessage(payload: ContactPayload): Promise<ContactResult> {
  if (!isContactBackendConfigured()) {
    return { status: 'draft', mailto: buildMailto(payload) };
  }

  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/contact_messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        subject: payload.subject,
        message: payload.message,
      }),
    });

    if (!response.ok) return { status: 'error' };
    return { status: 'sent' };
  } catch {
    return { status: 'error' };
  }
}
