import { STUDIO_INFO } from '../data/studioContent';

export interface EmailDispatchResult {
  status: 'sent' | 'needs_activation' | 'fallback';
  message: string;
}

export function buildBookingMailtoUrl(subject: string, body: string): string {
  return `mailto:${STUDIO_INFO.bookingEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function dispatchBookingEmail(
  subject: string,
  fields: Record<string, string>
): Promise<EmailDispatchResult> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(
      `https://formsubmit.co/ajax/${STUDIO_INFO.bookingEmail}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: subject,
          _template: 'table',
          _captcha: 'false',
          ...fields,
        }),
        signal: controller.signal,
      }
    );

    clearTimeout(timeout);

    const data = (await response.json().catch(() => null)) as {
      success?: string | boolean;
      message?: string;
    } | null;

    if (response.ok && (data?.success === 'true' || data?.success === true)) {
      return {
        status: 'sent',
        message: `Booking details emailed to ${STUDIO_INFO.bookingEmail}.`,
      };
    }

    const msg = (data?.message ?? '').toLowerCase();
    if (msg.includes('activate') || msg.includes('confirm')) {
      return {
        status: 'needs_activation',
        message: `One-time confirmation required: check ${STUDIO_INFO.bookingEmail} inbox to activate direct web delivery, or use Email App / WhatsApp below.`,
      };
    }

    return {
      status: 'fallback',
      message: `Use Email App (${STUDIO_INFO.bookingEmail}) or WhatsApp below to complete dispatch.`,
    };
  } catch {
    clearTimeout(timeout);
    return {
      status: 'fallback',
      message: `Use Email App (${STUDIO_INFO.bookingEmail}) or WhatsApp below to send your booking immediately.`,
    };
  }
}
