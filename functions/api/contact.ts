interface ContactPayload {
  name?: string;
  email?: string;
  messenger?: string;
  company?: string;
  type?: string;
  preferredReply?: string;
  language?: string;
  message?: string;
}

interface PagesContext {
  request: Request;
  env: Record<string, string | undefined>;
}

const TARGET_EMAIL = 'contact.webnora@gmail.com';

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const { request, env } = context;

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return json({ ok: false, error: 'Invalid JSON body' }, 400);
  }

  const name = (body.name ?? '').trim();
  const email = (body.email ?? '').trim();
  const messenger = (body.messenger ?? '').trim();
  const company = (body.company ?? '').trim() || '—';
  const type = (body.type ?? '').trim();
  const preferredReply = (body.preferredReply ?? 'Email').trim();
  const language = (body.language ?? 'EN').trim().toUpperCase();
  const message = (body.message ?? '').trim();

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !type || message.length < 10) {
    return json({ ok: false, error: 'Validation failed' }, 400);
  }

  const subject = `WEBNORA — New project enquiry from ${name}`;
  const textLines = [
    `Name: ${name}`,
    `Email: ${email}`,
    ...(messenger ? [`Telegram / WhatsApp: ${messenger}`] : []),
    `Business / Company: ${company}`,
    `Project Type: ${type}`,
    `Preferred Reply: ${preferredReply}`,
    `Language: ${language}`,
    '',
    message,
  ];
  const textBody = textLines.join('\n');

  // Option 1: Resend API (free tier: 3,000 emails/month on Cloudflare Pages)
  const resendKey = env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const fromAddress = env.CONTACT_FROM_EMAIL?.trim() || 'WEBNORA <onboarding@resend.dev>';
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [env.CONTACT_TO_EMAIL?.trim() || TARGET_EMAIL],
          reply_to: email,
          subject,
          text: textBody,
        }),
      });

      if (res.ok) {
        return json({ ok: true, provider: 'resend' });
      }
      const errText = await res.text();
      return json({ ok: false, configured: true, error: errText }, 502);
    } catch {
      return json({ ok: false, configured: true, error: 'Upstream mail error' }, 502);
    }
  }

  // Option 2: Web3Forms (free static/serverless form forwarding)
  const web3Key = env.WEB3FORMS_ACCESS_KEY?.trim();
  if (web3Key) {
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3Key,
          subject,
          from_name: name,
          replyto: email,
          name,
          email,
          messenger: messenger || '—',
          company,
          project_type: type,
          preferred_reply: preferredReply,
          language,
          message,
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as { success?: boolean };
        if (data.success) {
          return json({ ok: true, provider: 'web3forms' });
        }
      }
      return json({ ok: false, configured: true, error: 'Web3Forms failed' }, 502);
    } catch {
      return json({ ok: false, configured: true, error: 'Upstream form error' }, 502);
    }
  }

  // Not yet configured in Cloudflare Pages environment variables
  return json({ ok: false, configured: false }, 200);
}
