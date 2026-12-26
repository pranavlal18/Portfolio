import { useEffect, useImperativeHandle, useRef, useState, forwardRef } from 'react'
import { ArrowUpRight, Copy, Check, Mail } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import handsetImg from '../assets/art/handset.webp'

/*
 * Adapted from copy-any-ui's `contact` block with XPBD spring-cord physics.
 * Themed in the PLKB Zine palette: vermilion-orange outer band (#FF5719),
 * warm paper ink-bordered card (#FAF8F2), acid-lime highlights (#E3F545), cobalt ink ring.
 */
const LINKS = 9
const GRAVITY = 3000
const STEP = 1 / 600
const PLUG = { x: 0.645, y: 0.006 }
const PLUMB = 0.051

const Handset = forwardRef(function Handset(_, ref) {
  const boxRef = useRef(null)
  const bodyRef = useRef(null)
  const backRef = useRef(null)
  const frontRef = useRef(null)
  const shineRef = useRef(null)
  const ringAtRef = useRef(-1e9)
  const wakeRef = useRef(() => {})

  useImperativeHandle(ref, () => ({
    ring() {
      ringAtRef.current = performance.now()
      wakeRef.current()
    },
  }))

  useEffect(() => {
    const el = boxRef.current
    const set = bodyRef.current
    if (!el || !set) return
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    let points = []
    let tall = 0
    let wide = 0
    let link = 0
    let soft = 0
    let drop = 0
    let turns = 0
    let raf = 0
    let last = 0
    let calm = 0
    let visible = false
    let hold = null

    const lay = (fromAbove) => {
      const h = el.clientHeight
      const cx = el.clientWidth / 2
      tall = set.offsetHeight
      wide = set.offsetWidth
      drop = (h - tall) * 0.56
      turns = Math.round(5 + drop / 20)
      const total = drop + 16
      const stretch = total * 0.24
      link = (total - stretch) / LINKS
      soft = stretch / LINKS / (2 * GRAVITY)
      points = []
      const at = (x, y, w) => points.push({ x, y, px: x, py: y, vx: 0, vy: 0, w })
      const lift = fromAbove ? tall * 0.8 : 0
      for (let i = 0; i < LINKS; i++) {
        at(cx + (fromAbove ? i * 3 : 0), -16 + (total * i) / LINKS - lift * (i / LINKS), i ? 22 : 0)
      }
      at(cx + (fromAbove ? 34 : 0), drop - lift, 1)
      at(cx + (fromAbove ? 110 : 0), drop - lift + tall * 0.97, 1)
    }

    const pull = (a, b, rest, give) => {
      const dx = b.x - a.x
      const dy = b.y - a.y
      const d = Math.hypot(dx, dy) || 0.001
      const k = (d - rest) / (a.w + b.w + give / (STEP * STEP)) / d
      a.x += dx * k * a.w
      a.y += dy * k * a.w
      b.x -= dx * k * b.w
      b.y -= dy * k * b.w
    }

    const step = (buzz) => {
      const top = points[LINKS]
      const end = points[LINKS + 1]
      for (const p of points) {
        p.px = p.x
        p.py = p.y
        if (!p.w) continue
        const drag = 1 - STEP * (p.w > 1 ? 5 : hold ? 6 : 1.1)
        p.vx *= drag
        p.vy = p.vy * drag + GRAVITY * STEP
        p.x += p.vx * STEP
        p.y += p.vy * STEP
      }
      end.x += buzz * 0.55
      top.x -= buzz * 0.34
      if (hold) {
        const u = hold.u
        const s2 = (1 - u) ** 2 + u ** 2
        const ex = (hold.x - (top.x * (1 - u) + end.x * u)) * (0.07 / s2)
        const ey = (hold.y - (top.y * (1 - u) + end.y * u)) * (0.07 / s2)
        top.x += ex * (1 - u)
        top.y += ey * (1 - u)
        end.x += ex * u
        end.y += ey * u
      }
      for (let i = 0; i < LINKS; i++) pull(points[i], points[i + 1], link, soft)
      pull(top, end, tall * 0.97, 0)
      for (const p of points) {
        p.vx = (p.x - p.px) / STEP
        p.vy = (p.y - p.py) / STEP
      }
    }

    const along = (t) => {
      const i = Math.min(LINKS - 1, Math.floor(t))
      const f = t - i
      const b = points[i]
      const c = points[i + 1]
      const a = points[i - 1] ?? b
      const d = i + 2 <= LINKS ? points[i + 2] : c
      const at = (p, q, r, v) => [
        q + 0.5 * f * (r - p + f * (2 * p - 5 * q + 4 * r - v + f * (3 * (q - r) + v - p))),
        0.5 * (r - p + 2 * f * (2 * p - 5 * q + 4 * r - v) + 3 * f * f * (3 * (q - r) + v - p)),
      ]
      const [x, dx] = at(a.x, b.x, c.x, d.x)
      const [y, dy] = at(a.y, b.y, c.y, d.y)
      const n = Math.hypot(dx, dy) || 1
      return { x, y, dx: dx / n, dy: dy / n }
    }

    const draw = () => {
      const top = points[LINKS]
      const end = points[LINKS + 1]
      const angle = Math.atan2(top.x - end.x, end.y - top.y) - PLUMB
      set.style.transform = `translate3d(${top.x - wide * PLUG.x}px, ${top.y - tall * PLUG.y}px, 0) rotate(${angle}rad)`

      let length = 0
      for (let i = 0; i < LINKS; i++) {
        length += Math.hypot(points[i + 1].x - points[i].x, points[i + 1].y - points[i].y)
      }
      const radius = tall * 0.031 * Math.min(1.12, Math.max(0.5, (drop / length) ** 0.55))
      const coil = (turn) => {
        const q = turn / turns
        const p = along(q * LINKS)
        const ends = Math.min(1, Math.min(q * 9, (1 - q) * 7))
        const r = radius * ends * ends * (3 - 2 * ends)
        const phase = turn * Math.PI * 2
        const across = Math.cos(phase) * r
        const lean = Math.sin(phase) * r * 0.36
        return `${(p.x - p.dy * across + p.dx * lean).toFixed(1)} ${(p.y + p.dx * across + p.dy * lean).toFixed(1)}`
      }
      let behind = ''
      let ahead = ''
      let light = ''
      for (let n = 0; n < turns; n++) {
        for (let k = 0; k <= 9; k++) {
          ahead += `${k ? 'L' : 'M'}${coil(n + k / 18)}`
          behind += `${k ? 'L' : 'M'}${coil(n + 0.5 + k / 18)}`
        }
        light += `M${coil(n + 0.2)}L${coil(n + 0.26)}L${coil(n + 0.32)}`
      }
      backRef.current?.setAttribute('d', behind)
      frontRef.current?.setAttribute('d', ahead)
      shineRef.current?.setAttribute('d', light)
    }

    let debt = 0
    const tick = (now) => {
      debt += Math.min(0.034, (now - last) / 1000)
      last = now
      const t = (now - ringAtRef.current) / 1000
      const ringing = t < 0.62 || (t > 0.92 && t < 1.54)
      while (debt >= STEP) {
        debt -= STEP
        step(ringing ? Math.sin((now / 1000 - debt) * Math.PI * 2 * 17) * (tall / 440) : 0)
      }
      draw()
      let speed = 0
      for (const p of points) speed = Math.max(speed, Math.abs(p.vx) + Math.abs(p.vy))
      calm = speed < 3 && !hold && t > 1.6 ? calm + 1 : 0
      raf = calm > 30 || !visible ? 0 : requestAnimationFrame(tick)
    }

    wakeRef.current = () => {
      if (raf || !visible || query.matches) return
      calm = 0
      debt = 0
      last = performance.now()
      raf = requestAnimationFrame(tick)
    }

    let entered = false
    const watch = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting)
        if (visible && !entered) {
          entered = true
          lay(!query.matches)
          draw()
          el.dataset.ready = 'true'
        }
        wakeRef.current()
      },
      { threshold: 0.15 },
    )
    watch.observe(el)

    let sizeKey = `${el.clientWidth}x${el.clientHeight}`
    const resize = new ResizeObserver(() => {
      const next = `${el.clientWidth}x${el.clientHeight}`
      if (next === sizeKey || !entered) return
      sizeKey = next
      lay(false)
      draw()
    })
    resize.observe(el)

    const local = (e) => {
      const r = el.getBoundingClientRect()
      let x = e.clientX - r.left
      let y = e.clientY - r.top
      const a = points[0]
      const reach = Math.hypot(x - a.x, y - a.y)
      const max = drop + tall * ((hold?.u ?? 0.5) + 0.34)
      if (reach > max) {
        const k = (max + (reach - max) * 0.12) / reach
        x = a.x + (x - a.x) * k
        y = a.y + (y - a.y) * k
      }
      return { x, y }
    }

    const down = (e) => {
      if (query.matches || !points.length) return
      const top = points[LINKS]
      const end = points[LINKS + 1]
      const r = el.getBoundingClientRect()
      const dx = end.x - top.x
      const dy = end.y - top.y
      const u =
        ((e.clientX - r.left - top.x) * dx + (e.clientY - r.top - top.y) * dy) / (dx * dx + dy * dy)
      hold = { u: Math.min(1, Math.max(0, u)), x: 0, y: 0 }
      Object.assign(hold, local(e))
      set.setPointerCapture(e.pointerId)
      set.dataset.held = 'true'
      wakeRef.current()
    }
    const move = (e) => {
      if (hold) Object.assign(hold, local(e))
    }
    const up = () => {
      hold = null
      delete set.dataset.held
    }

    set.addEventListener('pointerdown', down)
    set.addEventListener('pointermove', move)
    set.addEventListener('pointerup', up)
    set.addEventListener('pointercancel', up)

    return () => {
      cancelAnimationFrame(raf)
      watch.disconnect()
      resize.disconnect()
      set.removeEventListener('pointerdown', down)
      set.removeEventListener('pointermove', move)
      set.removeEventListener('pointerup', up)
      set.removeEventListener('pointercancel', up)
    }
  }, [])

  return (
    <div className="pc-hang" ref={boxRef} aria-hidden="true">
      <svg className="pc-cord" aria-hidden="true">
        <path ref={backRef} className="pc-cord-back" />
        <path ref={frontRef} className="pc-cord-front" />
        <path ref={shineRef} className="pc-cord-shine" />
      </svg>
      <div className="pc-handset" ref={bodyRef}>
        <img className="pc-cast" src={handsetImg} alt="" draggable="false" />
        <img src={handsetImg} alt="" draggable="false" />
      </div>
    </div>
  )
})

export default function PhoneContact() {
  const phoneRef = useRef(null)
  const statusRef = useRef(null)
  const nameInputRef = useRef(null)

  const [payload, setPayload] = useState(null)
  const [sending, setSending] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [copied, setCopied] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (sending) return
    const fd = new FormData(e.currentTarget)
    const name = String(fd.get('name') ?? '').trim()
    const email = String(fd.get('email') ?? '').trim()
    const note = String(fd.get('note') ?? '').trim()
    const website = String(fd.get('website') ?? '').trim()

    setSending(true)
    setErrorMsg('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, note, website }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data?.error || 'Could not send message right now.')
      }
      setPayload({ name, first: name.split(/\s+/)[0] || name, email, note, sentViaApi: true })
      phoneRef.current?.ring()
      window.setTimeout(() => statusRef.current?.focus({ preventScroll: true }), 0)
    } catch (err) {
      setErrorMsg(err.message || 'Could not send message right now.')
      setPayload({ name, first: name.split(/\s+/)[0] || name, email, note, sentViaApi: false })
    } finally {
      setSending(false)
    }
  }

  const handleReset = () => {
    setPayload(null)
    setErrorMsg('')
    setCopied(false)
    window.setTimeout(() => nameInputRef.current?.focus({ preventScroll: true }), 0)
  }

  const mailtoHref = payload
    ? `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        `Hello Pranav — from ${payload.name}`,
      )}&body=${encodeURIComponent(`${payload.note}\n\n— ${payload.name}\n${payload.email}`)}`
    : `mailto:${PROFILE.email}`

  const handleCopyDraft = () => {
    if (!payload) return
    const text = `To: ${PROFILE.email}\nFrom: ${payload.name} <${payload.email}>\n\n${payload.note}`
    navigator.clipboard?.writeText(text).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section
      id="contact-form"
      aria-labelledby="pc-title"
      className="pc-section border-t-2 border-[#0E0E10]"
    >
      <div className="pc-panel">
        {/* Left: Physics Hanging Handset */}
        <div className="relative flex flex-col justify-between min-h-[290px] lg:min-h-0">
          <div className="p-5 pb-0 relative z-10 pointer-events-none flex items-center justify-between">
            <span className="font-mono-ui text-xs font-bold uppercase px-2.5 py-1 rounded-full bg-[#E3F545] text-[#0E0E10] border-[1.5px] border-[#0E0E10]">
              PULL THE CORD ↓
            </span>
          </div>
          <Handset ref={phoneRef} />
        </div>

        {/* Right: Contact Form */}
        <div className="pc-side">
          {payload ? (
            <div ref={statusRef} tabIndex={-1} className="space-y-4 outline-none">
              <p className="font-mono-ui text-xs font-bold uppercase tracking-widest text-[var(--orange)]">
                {payload.sentViaApi ? '/ MESSAGE SENT' : '/ DIRECT FALLBACK'}
              </p>
              <h2 id="pc-title" className="font-display text-4xl sm:text-5xl leading-[0.94]">
                {payload.sentViaApi ? (
                  <>
                    GOT IT,
                    <br />
                    {payload.first.toUpperCase()}!
                  </>
                ) : (
                  <>
                    ALMOST SENT,
                    <br />
                    {payload.first.toUpperCase()}.
                  </>
                )}
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-soft)] leading-relaxed max-w-md">
                {payload.sentViaApi ? (
                  <>
                    Your message was sent straight to{' '}
                    <strong className="font-mono-ui">{PROFILE.email}</strong>. I&apos;ll get back to
                    you at <strong className="font-mono-ui">{payload.email}</strong>.
                  </>
                ) : (
                  <>
                    {errorMsg ? `${errorMsg} ` : ''}You can still send your note directly via your
                    email app or copy the draft below to{' '}
                    <strong className="font-mono-ui">{PROFILE.email}</strong>.
                  </>
                )}
              </p>

              {!payload.sentViaApi && (
                <div className="flex flex-wrap gap-3 pt-2">
                  <a href={mailtoHref} className="btn-primary-zine focus-ring">
                    <Mail size={15} />
                    Open Mail App
                    <ArrowUpRight size={14} />
                  </a>
                  <button type="button" onClick={handleCopyDraft} className="btn-outline-zine focus-ring">
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    {copied ? 'Draft Copied' : 'Copy Draft'}
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={handleReset}
                className="font-mono-ui text-xs font-bold underline underline-offset-4 cursor-pointer hover:text-[var(--orange)] pt-2"
              >
                Write another note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="pc-form">
              <p className="font-mono-ui text-xs font-bold uppercase tracking-widest text-[var(--orange)] mb-1">
                / DIRECT LINE
              </p>
              <h2 id="pc-title" className="font-display text-4xl sm:text-5xl leading-[0.94] mb-2">
                GIVE ME A <span className="text-[var(--cobalt)]">RING.</span>
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-soft)] mb-5">
                Leave a note and pull the handset. I reply within two days.
              </p>

              {/* Honeypot field for spam bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="pc-website">Website</label>
                <input id="pc-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <label htmlFor="pc-name">Name</label>
              <input
                ref={nameInputRef}
                id="pc-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                required
              />

              <label htmlFor="pc-email">Email</label>
              <input
                id="pc-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@domain.com"
                required
              />

              <label htmlFor="pc-note">What&apos;s it about?</label>
              <textarea
                id="pc-note"
                name="note"
                rows={4}
                placeholder="Tell me about the role, project, or idea..."
                required
              />

              <button
                type="submit"
                disabled={sending}
                className="btn-primary-zine pc-send focus-ring disabled:opacity-60 disabled:cursor-wait"
              >
                {sending ? 'Sending...' : 'Send Message'}
                {!sending && <ArrowUpRight size={15} strokeWidth={2.5} />}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
