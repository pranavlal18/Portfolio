const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  let body = req.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      return res.status(400).json({ error: 'Invalid JSON payload' })
    }
  }

  const name = String(body?.name ?? '').trim()
  const email = String(body?.email ?? '').trim()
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
