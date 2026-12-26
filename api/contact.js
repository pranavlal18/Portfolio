const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 5
const rateBuckets = new Map()

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function stripControls(value) {
  return String(value).replace(/[\r\n\t]+/g, ' ').trim()
}

function isAllowedOrigin(req) {
  const origin = req.headers?.origin
  if (!origin) return true

  let originHost
  try {
    originHost = new URL(origin).host.toLowerCase()
  } catch {
    return false
  }

  const reqHost = String(req.headers?.['x-forwarded-host'] || req.headers?.host || '')
    .split(',')[0]
    .trim()
    .toLowerCase()
  if (reqHost && originHost === reqHost) return true

  const extra = String(process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
  return extra.some((allowed) => {
    try {
      return new URL(allowed).host.toLowerCase() === originHost
    } catch {
      return allowed === originHost
    }
  })
}

function isRateLimited(ip) {
  const now = Date.now()
  const key = ip || 'unknown'
  const recent = (rateBuckets.get(key) || []).filter((ts) => now - ts < WINDOW_MS)
  if (recent.length >= MAX_REQUESTS) {
    rateBuckets.set(key, recent)
    return true
  }
  recent.push(now)
  rateBuckets.set(key, recent)
  // Bound map size in long-lived warm instances
  if (rateBuckets.size > 500) {
    for (const [k, list] of rateBuckets) {
      if (list.every((ts) => now - ts >= WINDOW_MS)) rateBuckets.delete(k)
    }
  }
  return false
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  if (!isAllowedOrigin(req)) {
    return res.status(403).json({ error: 'Forbidden origin' })
  }

  const ip = String(req.headers?.['x-forwarded-for'] || '').split(',')[0].trim()
  if (isRateLimited(ip)) {
    return res.status(429).json({ error: 'Too many messages. Please try again in a few minutes.' })
  }

  const contentLength = Number(req.headers?.['content-length'] || 0)
  if (contentLength > 16384) {
    return res.status(413).json({ error: 'Message payload is too large.' })
  }

  let body = req.body
  if (typeof body === 'string') {
    if (body.length > 16384) {
      return res.status(413).json({ error: 'Message payload is too large.' })
    }
    try {
      body = JSON.parse(body)
    } catch {
      return res.status(400).json({ error: 'Invalid JSON payload' })
    }
  }

  const name = stripControls(body?.name ?? '')
  const email = stripControls(body?.email ?? '')
  const note = String(body?.note ?? body?.message ?? '').trim()
  const website = String(body?.website ?? '').trim()

  // Honeypot trap: silently accept bot submissions without calling Resend.
  if (website) {
    return res.status(200).json({ ok: true })
  }

  if (!name || name.length > 120) {
    return res.status(400).json({ error: 'Please enter a valid name.' })
  }
  if (!EMAIL_RE.test(email) || email.length > 200) {
    return res.status(400).json({ error: 'Please enter a valid email address.' })
  }
  if (!note || note.length < 4 || note.length > 4000) {
    return res.status(400).json({ error: 'Please enter a short message (4–4000 characters).' })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return res.status(503).json({
      error: 'Email service is not configured yet (missing RESEND_API_KEY).',
    })
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || 'pranavlal18@gmail.com'
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ||
    process.env.CONTACT_FROM ||
    'Portfolio Contact <onboarding@resend.dev>'

  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeNote = escapeHtml(note).replace(/\n/g, '<br />')

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `Portfolio inquiry from ${name}`,
        text: `From: ${name} <${email}>\n\n${note}`,
        html: `
          <div style="font-family: ui-sans-serif, system-ui, sans-serif; line-height: 1.5; color: #0E0E10;">
            <p style="margin: 0 0 12px;"><strong>From:</strong> ${safeName} (&lt;${safeEmail}&gt;)</p>
            <div style="padding: 14px 16px; border: 1.5px solid #0E0E10; background: #FAF8F2; border-radius: 6px;">
              ${safeNote}
            </div>
          </div>
        `,
      }),
    })

    if (!response.ok) {
      const data = await response.json().catch(() => ({}))
      return res.status(502).json({
        error: data?.message || 'Could not send message via Resend.',
      })
    }

    const result = await response.json().catch(() => ({}))
    return res.status(200).json({ ok: true, id: result?.id || null })
  } catch {
    return res.status(502).json({ error: 'Network error while sending message.' })
  }
}
