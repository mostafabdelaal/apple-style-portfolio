/**
 * Sends contact messages by email through Resend. Runs as a Vercel Function.
 * Needs RESEND_API_KEY, CONTACT_TO and CONTACT_FROM in the environment.
 */
const reply = (status: number, error?: string) => Response.json(error ? { error } : { ok: true }, { status });

export async function POST(request: Request): Promise<Response> {
  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) return reply(503, 'The form is not connected yet.');

  // Browsers always send Origin with a POST; refuse forms on other sites.
  const origin = request.headers.get('origin');
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== request.headers.get('host')) {
    return reply(403, 'Send the message from the website.');
  }

  let data: Record<string, unknown>;
  try {
    const body: unknown = request.headers.get('content-type')?.includes('application/json')
      ? await request.json()
      : Object.fromEntries(await request.formData());
    data = body && typeof body === 'object' ? (body as Record<string, unknown>) : {};
  } catch {
    return reply(400, 'The message could not be read.');
  }

  const text = (key: string) => (typeof data[key] === 'string' ? data[key].trim() : '');
  // People never see this field, so only bots fill it in. Let them think it worked.
  if (text('website')) return reply(200);

  const name = text('name').replace(/[\r\n]+/g, ' ');
  const email = text('email');
  const message = text('message');
  if (!name || name.length > 100) return reply(400, 'Enter your name.');
  if (email.length > 200 || !/^[^\s@<>,]+@[^\s@<>,]+\.[^\s@<>,]+$/.test(email)) return reply(400, 'Enter a valid email address.');
  if (!message || message.length > 5000) return reply(400, 'Enter a message of up to 5,000 characters.');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `${message}\n\n${name}\n${email}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return reply(200);
    // Log the status only: messages are private.
    console.error('Resend refused the message', response.status);
  } catch (error) {
    console.error('Resend could not be reached', error instanceof Error ? error.name : '');
  }
  return reply(502, 'The message could not be sent.');
}
