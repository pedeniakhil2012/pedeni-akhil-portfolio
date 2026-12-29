/**
 * Cloudflare Pages Function: POST /api/contact
 * Verifies Cloudflare Turnstile token server-side before accepting contact/booking submissions.
 */
export async function onRequestPost(context) {
  const { request, env } = context;

  const jsonHeaders = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  };

  let payload = {};
  const contentType = request.headers.get('content-type') || '';

  try {
    if (contentType.includes('application/json')) {
      payload = await request.json();
    } else if (
      contentType.includes('application/x-www-form-urlencoded') ||
      contentType.includes('multipart/form-data')
    ) {
      const formData = await request.formData();
      payload = Object.fromEntries(formData.entries());
    } else {
      return new Response(JSON.stringify({ ok: false, error: 'Unsupported content type' }), {
        status: 415,
        headers: jsonHeaders
      });
    }
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid request body' }), {
      status: 400,
      headers: jsonHeaders
    });
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';
  const surface = payload.surface === 'booking' ? 'booking' : 'contact';
  const token = payload['cf-turnstile-response'];

  if (!name || !email || !message) {
    return new Response(JSON.stringify({ ok: false, error: 'Name, email, and message are required' }), {
      status: 400,
      headers: jsonHeaders
    });
  }

  const expectedHostnames = new Set(
    (env.TURNSTILE_HOSTNAMES || 'pedeniakhil.dpdns.org')
      .split(',')
      .map((hostname) => hostname.trim())
      .filter(Boolean)
  );

  if (
    !env.TURNSTILE_SECRET ||
    typeof token !== 'string' ||
    token.length === 0 ||
    token.length > 2048 ||
    expectedHostnames.size === 0
  ) {
    return new Response(JSON.stringify({ ok: false, error: 'Forbidden' }), {
      status: 403,
      headers: jsonHeaders
    });
  }

  const clientIp = request.headers.get('CF-Connecting-IP') || '';

  let result;
  try {
    const body = new URLSearchParams({
      secret: env.TURNSTILE_SECRET,
      response: token
    });
    if (clientIp) {
      body.set('remoteip', clientIp);
    }

    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      signal: AbortSignal.timeout(10_000),
      body
    });

    if (!r.ok) {
      throw new Error(`siteverify ${r.status}`);
    }
    result = await r.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Verification failed' }), {
      status: 403,
      headers: jsonHeaders
    });
  }

  if (
    !result.success ||
    result.action !== surface ||
    !expectedHostnames.has(result.hostname)
  ) {
    return new Response(JSON.stringify({ ok: false, error: 'Turnstile verification rejected' }), {
      status: 403,
      headers: jsonHeaders
    });
  }

  return new Response(
    JSON.stringify({
      ok: true,
      verified: true,
      action: result.action,
      message: `Thank you, ${name}. Your message has been verified.`
    }),
    {
      status: 200,
      headers: jsonHeaders
    }
  );
}
