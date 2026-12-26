import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { LAB_PROJECTS } from '../data/portfolio'

/*
 * Adapted directly from copy-any-ui's `project-stack` block:
 * A real WebGL2 curved cylinder gallery wall seen from inside its near wall.
 * Drag horizontally to spin, use arrow keys, or click any poster to open its case study.
 */
const TURN = Math.PI * 2
const BACK = 0.955
const DRIFT = 0.042
const PW = 800
const PH = 880

const VERT = `#version 300 es
in vec2 uv;
uniform float mid, arc, tall, back;
uniform vec3 view;
out vec2 at;
void main() {
  float a = mid + (uv.x - 0.5) * arc;
  float z = back + cos(a);
  gl_Position = vec4(view.x * sin(a), view.y * (0.5 - uv.y) * tall + view.z * z, 0.0, z);
  at = uv;
}`

const FRAG = `#version 300 es
precision highp float;
in vec2 at;
uniform sampler2D art;
uniform vec2 size;
out vec4 colour;
void main() {
  float r = 0.048 * size.y;
  vec2 q = abs(at - 0.5) * size - size * 0.5 + r;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  float a = clamp(0.5 - d / max(fwidth(d), 1e-5), 0.0, 1.0);
  colour = vec4(texture(art, at).rgb * a, a);
}`

const isReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const mod = (n, m) => ((n % m) + m) % m

function roomMetrics(w, total) {
  const small = w < 720
  const skip = small ? 2 : 1
  const n = Math.floor(total / skip)
  const step = TURN / n
  return {
    n,
    skip,
    step,
    arc: step * 0.945,
    tall: step * 1.12,
    focal: w * (small ? 0.36 : 0.176),
  }
}

function angleAt(x, w, total) {
  const k = x / roomMetrics(w, total).focal
  const q = Math.max(-1, Math.min(1, (k * BACK) / Math.sqrt(1 + k * k)))
  return Math.atan(k) + Math.asin(q)
}

function setupGL(gl) {
  const prog = gl.createProgram()
  for (const [type, src] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ]) {
    const sh = gl.createShader(type)
    if (!sh) return null
    gl.shaderSource(sh, src)
    gl.compileShader(sh)
    gl.attachShader(prog, sh)
  }
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
  gl.useProgram(prog)

  const cols = 28
  const verts = new Float32Array(
    Array.from({ length: cols + 1 }, (_, i) => [i / cols, 0, i / cols, 1]).flat(),
  )
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(gl.getAttribLocation(prog, 'uv'), 2, gl.FLOAT, false, 0, 0)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  const u = (name) => gl.getUniformLocation(prog, name)
  gl.uniform1f(u('back'), BACK)
  return {
    arc: u('arc'),
    tall: u('tall'),
    size: u('size'),
    mid: u('mid'),
    view: u('view'),
    count: (cols + 1) * 2,
  }
}

function uploadTex(gl, tex, canvas) {
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  const ext = gl.getExtension('EXT_texture_filter_anisotropic')
  if (ext) gl.texParameterf(gl.TEXTURE_2D, ext.TEXTURE_MAX_ANISOTROPY_EXT, 8)
}

function drawRoundedRect(c, x, y, w, h, r) {
  c.beginPath()
  c.moveTo(x + r, y)
  c.arcTo(x + w, y, x + w, y + h, r)
  c.arcTo(x + w, y + h, x, y + h, r)
  c.arcTo(x, y + h, x, y, r)
  c.arcTo(x, y, x + w, y, r)
  c.closePath()
}

function paintProjectPoster(p, index, img) {
  const cv = document.createElement('canvas')
  cv.width = PW
  cv.height = PH
  const c = cv.getContext('2d')
  if (!c) return cv

  const ink = '#0E0E10'
  const cobalt = '#163FE0'
  const orange = '#FF5719'
  const lime = '#E3F545'
  const bone = '#EAE3D2'
  const periwinkle = '#C7D6FF'
  const peach = '#FCD5C4'

  const disc = (x, y, r, color) => {
    c.fillStyle = color
    c.beginPath()
    c.arc(x, y, r, 0, Math.PI * 2)
    c.fill()
  }

  // Base graphic / photo layer
  if (p.posterStyle === 'dudhwala' && img) {
    c.fillStyle = '#2C3B4D'
    c.fillRect(0, 0, PW, PH)
    const k = Math.max(PW / img.naturalWidth, PH / img.naturalHeight)
    const w = img.naturalWidth * k
    const h = img.naturalHeight * k
    c.drawImage(img, (PW - w) / 2, (PH - h) / 2 - 22, w, h)
  } else if (p.posterStyle === 'bingetime' && img) {
    c.fillStyle = '#F3F0E8'
    c.fillRect(0, 0, PW, PH)
    c.fillStyle = lime
    c.fillRect(0, 0, PW, 118)
    const size = 470
    c.drawImage(img, (PW - size) / 2, (PH - size) / 2 - 18, size, size)
    c.fillStyle = ink
    c.fillRect(0, PH - 195, PW, 195)
  } else if (p.posterStyle === 'fridge' && img) {
    c.fillStyle = '#24563B'
    c.fillRect(0, 0, PW, PH)
    const size = 620
    c.drawImage(img, (PW - size) / 2, (PH - size) / 2 - 60, size, size)
  } else if (p.posterStyle === 'expense' && img) {
    c.fillStyle = '#F4FAF7'
    c.fillRect(0, 0, PW, PH)
    const size = 560
    c.drawImage(img, (PW - size) / 2, (PH - size) / 2 - 65, size, size)
  } else if (p.posterStyle === 'ssc' && img) {
    c.fillStyle = '#1E54E7'
    c.fillRect(0, 0, PW, PH)
    const size = 500
    c.drawImage(img, (PW - size) / 2, (PH - size) / 2 - 65, size, size)
  } else if (p.posterStyle === 'focuslog' && img) {
    c.fillStyle = '#13161B'
    c.fillRect(0, 0, PW, PH)
    const k = Math.max(PW / img.naturalWidth, PH / img.naturalHeight)
    const w = img.naturalWidth * k
    const h = img.naturalHeight * k
    c.drawImage(img, (PW - w) / 2, (PH - h) / 2 - 20, w, h)
  } else if (p.posterStyle === 'photo' && img) {
    c.fillStyle = ink
    c.fillRect(0, 0, PW, PH)
    const k = Math.max(PW / img.naturalWidth, PH / img.naturalHeight)
    const w = img.naturalWidth * k
    const h = img.naturalHeight * k
    c.drawImage(img, (PW - w) / 2, (PH - h) / 2, w, h)
    // Dark bottom scrim for legible title
    const grad = c.createLinearGradient(0, PH * 0.45, 0, PH)
    grad.addColorStop(0, 'rgba(14,14,16,0)')
    grad.addColorStop(1, 'rgba(14,14,16,0.92)')
    c.fillStyle = grad
    c.fillRect(0, PH * 0.45, PW, PH * 0.55)
  } else if (p.posterStyle === 'cobalt-rings') {
    c.fillStyle = cobalt
    c.fillRect(0, 0, PW, PH)
    for (let k = 5; k > 0; k--) disc(560, 320, k * 105, k % 2 ? bone : cobalt)
  } else if (p.posterStyle === 'ink-dial') {
    c.fillStyle = '#D7E6D8'
    c.fillRect(0, 0, PW, PH)
    c.save()
    c.translate(400, 380)
    c.fillStyle = ink
    for (let k = 0; k < 24; k++) {
      c.rotate(Math.PI / 12)
      c.fillRect(-11, -245, 22, 42 + k * 5.5)
    }
    c.restore()
  } else if (p.posterStyle === 'orange-bars') {
    c.fillStyle = orange
    c.fillRect(0, 0, PW, PH)
    c.fillStyle = ink
    for (let k = 0; k < 6; k++) c.fillRect(72 + k * 112, 160 + (k % 3) * 85, 76, 420 - (k % 3) * 65)
  } else if (p.posterStyle === 'lime-halves') {
    c.fillStyle = lime
    c.fillRect(0, 0, PW, PH)
    c.fillStyle = ink
    for (let k = 0; k < 3; k++) {
      c.beginPath()
      c.arc(k % 2 ? 500 : 300, 210 + k * 175, 165, Math.PI, 0)
      c.fill()
    }
  } else if (p.posterStyle === 'bone-halftone') {
    c.fillStyle = bone
    c.fillRect(0, 0, PW, PH)
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 9; x++) {
        const d = Math.hypot(x - 5.5, y - 3) / 7
        disc(60 + x * 85, 120 + y * 75, Math.max(4, 34 * (1 - d)), cobalt)
      }
    }
  } else if (p.posterStyle === 'ink-sun') {
    c.fillStyle = ink
    c.fillRect(0, 0, PW, PH)
    disc(400, 390, 250, orange)
    c.fillStyle = ink
    for (let k = 0; k < 6; k++) c.fillRect(0, 410 + k * 40, PW, 7 + k * 4)
  } else if (p.posterStyle === 'pastel-steps') {
    c.fillStyle = periwinkle
    c.fillRect(0, 0, PW, PH)
    c.fillStyle = cobalt
    for (let k = 0; k < 5; k++) c.fillRect(k * 160, 560 - k * 95, 160, PH)
  } else if (p.posterStyle === 'cobalt-amp') {
    c.fillStyle = cobalt
    c.fillRect(0, 0, PW, PH)
    c.fillStyle = peach
    c.font = '700 720px Anton, Impact, sans-serif'
    c.fillText('&', 80, 620)
  } else if (p.posterStyle === 'peach-smear') {
    c.fillStyle = peach
    c.fillRect(0, 0, PW, PH)
    for (let row = 0; row < 3; row++) {
      const y = 210 + row * 165
      const flip = row % 2 ? -1 : 1
      const from = row % 2 ? 620 : 180
      for (let k = 9; k >= 0; k--) {
        c.globalAlpha = k === 0 ? 1 : 0.16
        c.fillStyle = ink
        c.beginPath()
        c.ellipse(from + flip * k * 40, y, 74 + k * 2, 52, 0, 0, Math.PI * 2)
        c.fill()
      }
      c.globalAlpha = 1
    }
  } else if (p.posterStyle === 'orange-crescent') {
    c.fillStyle = orange
    c.fillRect(0, 0, PW, PH)
    disc(380, 380, 260, bone)
    disc(495, 325, 225, orange)
  } else {
    c.fillStyle = bone
    c.fillRect(0, 0, PW, PH)
    c.strokeStyle = ink
    c.lineWidth = 3
    for (let gx = 80; gx < PW; gx += 120) {
      c.beginPath()
      c.moveTo(gx, 90)
      c.lineTo(gx, 660)
      c.stroke()
    }
    for (let gy = 120; gy < 660; gy += 110) {
      c.beginPath()
      c.moveTo(60, gy)
      c.lineTo(PW - 60, gy)
      c.stroke()
    }
    disc(590, 240, 88, lime)
  }

  // Decide ink contrast for footer label strip
  const darkPoster =
    p.posterStyle === 'photo' ||
    p.posterStyle === 'dudhwala' ||
    p.posterStyle === 'bingetime' ||
    p.posterStyle === 'fridge' ||
    p.posterStyle === 'ssc' ||
    p.posterStyle === 'focuslog' ||
    p.posterStyle === 'cobalt-rings' ||
    p.posterStyle === 'orange-bars' ||
    p.posterStyle === 'ink-sun' ||
    p.posterStyle === 'cobalt-amp' ||
    p.posterStyle === 'orange-crescent'

  const labelFg = darkPoster ? '#FAF8F2' : ink
  const subFg = darkPoster ? 'rgba(250,248,242,0.78)' : 'rgba(14,14,16,0.72)'
  const badgeBg = darkPoster ? lime : ink
  const badgeFg = darkPoster ? ink : '#FAF8F2'

  // Subtle dark footer wash on non-photo dark posters so titles pop
  if (
    p.posterStyle === 'cobalt-rings' ||
    p.posterStyle === 'orange-bars' ||
    p.posterStyle === 'cobalt-amp' ||
    p.posterStyle === 'orange-crescent' ||
    p.posterStyle === 'dudhwala' ||
    p.posterStyle === 'fridge' ||
    p.posterStyle === 'ssc' ||
    p.posterStyle === 'focuslog'
  ) {
    const grad = c.createLinearGradient(0, PH - 260, 0, PH)
    grad.addColorStop(0, 'rgba(14,14,16,0)')
    grad.addColorStop(1, 'rgba(14,14,16,0.82)')
    c.fillStyle = grad
    c.fillRect(0, PH - 260, PW, 260)
  } else if (!darkPoster) {
    const grad = c.createLinearGradient(0, PH - 250, 0, PH)
    grad.addColorStop(0, 'rgba(243,240,232,0)')
    grad.addColorStop(0.5, 'rgba(243,240,232,0.88)')
    grad.addColorStop(1, 'rgba(243,240,232,0.97)')
    c.fillStyle = grad
    c.fillRect(0, PH - 250, PW, 250)
  }

  // Top-left index pill
  const numStr = `${String(index + 1).padStart(2, '0')}`
  c.fillStyle = badgeBg
  drawRoundedRect(c, 42, 42, 74, 46, 10)
  c.fill()
  c.fillStyle = badgeFg
  c.font = '700 28px "IBM Plex Mono", monospace'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillText(numStr, 79, 66)

  // Bottom title + subtitle + tags
  c.textAlign = 'left'
  c.textBaseline = 'alphabetic'
  c.fillStyle = labelFg
  c.font = '400 64px Anton, Impact, sans-serif'
  const titleText = p.title.toUpperCase()
  const maxW = PW - 84
  c.fillText(titleText, 42, PH - 110, maxW)

  c.fillStyle = subFg
  c.font = '600 28px "IBM Plex Mono", monospace'
  c.fillText(p.subtitle || '', 42, PH - 68, maxW)

  // Tags
  let tx = 42
  c.font = '700 22px "IBM Plex Mono", monospace'
  for (const tag of (p.tags || []).slice(0, 2)) {
    const tw = c.measureText(tag).width + 32
    c.fillStyle = darkPoster ? 'rgba(14,14,16,0.72)' : 'rgba(255,255,255,0.82)'
    c.strokeStyle = darkPoster ? 'rgba(255,255,255,0.45)' : ink
    c.lineWidth = 3
    drawRoundedRect(c, tx, PH - 52, tw, 36, 18)
    c.fill()
    c.stroke()
    c.fillStyle = darkPoster ? '#FAF8F2' : ink
    c.fillText(tag, tx + 16, PH - 27)
    tx += tw + 12
  }

  // Crisp outer ink frame
  c.strokeStyle = ink
  c.lineWidth = 10
  c.strokeRect(5, 5, PW - 10, PH - 10)

  return cv
}

export default function FallingLab({ onSelectProject }) {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const [front, setFront] = useState(0)
  const [mode, setMode] = useState('wait') // wait | on | off
  const stateRef = useRef({
    a: 0,
    v: 0,
    to: null,
    held: false,
    still: false,
    front: 0,
  })
  const wakeRef = useRef(() => {})
  const grabRef = useRef({ at: 0, t: 0, x0: 0, y0: 0, moved: 0 })

  useEffect(() => {
    const cv = canvasRef.current
    const root = sectionRef.current
    if (!cv || !root) return
    const gl = cv.getContext('webgl2', { alpha: true, antialias: true })
    const kit = gl && setupGL(gl)
    if (!gl || !kit) {
      setMode('off')
      return
    }

    const st = stateRef.current
    let raf = 0
    let last = 0
    let seen = true
    let live = true
    const textures = LAB_PROJECTS.map(() => gl.createTexture())

    const draw = () => {
      const w = cv.clientWidth
      const h = cv.clientHeight
      if (!w || !h) return
      const { n, skip, step, arc, tall, focal: f } = roomMetrics(w, LAB_PROJECTS.length)
      const squash = Math.min(1, (h * 0.62) / (w * 0.36))
      const mid = w < 720 ? 0.62 : 0.64
      gl.viewport(0, 0, cv.width, cv.height)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform1f(kit.arc, arc)
      gl.uniform1f(kit.tall, tall)
      gl.uniform2f(kit.size, arc, tall)
      gl.uniform3f(kit.view, (2 * f) / w, (2 * f * squash) / h, 1 - 2 * mid)
      for (let i = 0; i < n; i++) {
        const a = mod(i * step + st.a + Math.PI, TURN) - Math.PI
        if (Math.abs(a) > 2.95) continue
        gl.bindTexture(gl.TEXTURE_2D, textures[i * skip])
        gl.uniform1f(kit.mid, a)
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, kit.count)
      }
      const current = mod(Math.round(-st.a / step), n) * skip
      if (current !== st.front) {
        st.front = current
        setFront(current)
      }
    }

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 1 / 30)
      last = now
      if (!st.held) {
        if (st.to !== null) {
          const w = 7
          for (let i = 0; i < 4; i++) {
            st.v += (w * w * (st.to - st.a) - 2 * w * st.v) * (dt / 4)
            st.a += st.v * (dt / 4)
          }
          if (Math.abs(st.to - st.a) < 0.002 && Math.abs(st.v) < 0.01) {
            st.a = st.to
            st.v = 0
            st.to = null
          }
        } else {
          const rest = st.still ? 0 : DRIFT * (st.v >= 0 ? 1 : -1)
          st.v = rest + (st.v - rest) * Math.exp(-dt / 0.8)
          st.a += st.v * dt
        }
      }
      draw()
      raf = requestAnimationFrame(frame)
    }

    const start = () => {
      if (raf || !seen || !live) return
      if (isReducedMotion()) {
        if (st.to !== null) st.a = st.to
        draw()
        return
      }
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }

    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    wakeRef.current = start

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      cv.width = Math.round(cv.clientWidth * dpr)
      cv.height = Math.round(cv.clientHeight * dpr)
      draw()
    }

    const loadAll = async () => {
      await Promise.all([
        document.fonts.load('400 64px Anton'),
        document.fonts.load('700 28px "IBM Plex Mono"'),
      ]).catch(() => {})

      await Promise.all(
        LAB_PROJECTS.map(async (p, i) => {
          let img
          if (p.image) {
            img = new Image()
            img.src = p.image
            await img.decode().catch(() => {
              img = undefined
            })
          }
          if (live) uploadTex(gl, textures[i], paintProjectPoster(p, i, img))
        }),
      )
      if (!live) return
      size()
      if (!isReducedMotion()) st.v = -1.1
      setMode('on')
      start()
    }

    const ro = new ResizeObserver(size)
    ro.observe(cv)
    const io = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting
      if (seen) start()
      else stop()
    })

    // Gentle scroll-velocity impulse: nudges the curved wall as you scroll past,
    // without ever hijacking or locking native page scrolling.
    let lastScrollY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const dy = y - lastScrollY
      lastScrollY = y
      if (!seen || st.held || st.to !== null || isReducedMotion()) return
      st.v = Math.max(-3.5, Math.min(3.5, st.v - dy * 0.0045))
      start()
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    loadAll().then(() => live && io.observe(cv))

    return () => {
      live = false
      stop()
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      textures.forEach((t) => gl.deleteTexture(t))
    }
  }, [])

  const nudge = useCallback((dir) => {
    const cv = canvasRef.current
    if (!cv) return
    const st = stateRef.current
    const { step } = roomMetrics(cv.clientWidth, LAB_PROJECTS.length)
    const here = Math.round(-(st.to ?? st.a) / step)
    st.to = -(here + dir) * step
    wakeRef.current()
  }, [])

  const under = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    return angleAt(e.clientX - r.left - r.width / 2, r.width, LAB_PROJECTS.length)
  }

  const onPointerDown = (e) => {
    if (e.button) return
    e.currentTarget.setPointerCapture(e.pointerId)
    const st = stateRef.current
    st.held = true
    st.to = null
    st.v = 0
    grabRef.current = {
      at: under(e),
      t: e.timeStamp,
      x0: e.clientX,
      y0: e.clientY,
      moved: 0,
    }
  }

  const onPointerMove = (e) => {
    const st = stateRef.current
    if (!st.held) return
    const a = under(e)
    const d = a - grabRef.current.at
    const dt = Math.max(e.timeStamp - grabRef.current.t, 1) / 1000
    st.a += d
    st.v = st.v * 0.6 + (d / dt) * 0.4
    grabRef.current.moved = Math.max(
      grabRef.current.moved,
      Math.hypot(e.clientX - grabRef.current.x0, e.clientY - grabRef.current.y0),
    )
    grabRef.current.at = a
    grabRef.current.t = e.timeStamp
    if (isReducedMotion()) wakeRef.current()
  }

  const onPointerUp = (e) => {
    const st = stateRef.current
    if (!st.held) return
    st.held = false
    if (grabRef.current.moved < 8) {
      // Treat as click: pick the poster under the pointer
      const r = e.currentTarget.getBoundingClientRect()
      const aClick = angleAt(e.clientX - r.left - r.width / 2, r.width, LAB_PROJECTS.length)
      const { n, skip, step } = roomMetrics(r.width, LAB_PROJECTS.length)
      const idx = mod(Math.round((aClick - st.a) / step), n) * skip
      onSelectProject(LAB_PROJECTS[idx])
      return
    }
    if (e.timeStamp - grabRef.current.t > 90) st.v = 0
    st.v = Math.max(-7, Math.min(7, st.v))
  }

  const onKeyDown = useCallback(
    (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        e.preventDefault()
        nudge(1)
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        e.preventDefault()
        nudge(-1)
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        onSelectProject(LAB_PROJECTS[stateRef.current.front])
      }
    },
    [nudge, onSelectProject],
  )

  const currentProject = LAB_PROJECTS[front] || LAB_PROJECTS[0]

  return (
    <section
      ref={sectionRef}
      id="lab"
      aria-labelledby="lab-title"
      className="relative border-b-2 border-[var(--ink)] overflow-x-clip bg-[var(--paper)] min-h-[640px] sm:min-h-[720px] flex flex-col justify-between"
    >
      {/* Centered Header — matches copy-any-ui project-stack silhouette */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 text-center pointer-events-none">
        <h2
          id="lab-title"
          className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.9] mb-3"
        >
          PROJECT <span className="text-[var(--cobalt)]">WALL</span>
        </h2>
        <p className="text-sm sm:text-base max-w-xl mx-auto text-[var(--ink-soft)] leading-relaxed">
          Shipped apps, AI agents, and tools hung inside one curved room. Drag the wall, use arrow keys, or click any poster to inspect.
        </p>
      </div>

      {/* WebGL2 Curved Cylinder Wall (from copy-any-ui project-stack) */}
      <div
        role="slider"
        tabIndex={0}
        aria-label="Turn the curved wall of projects"
        aria-orientation="horizontal"
        aria-valuemin={1}
        aria-valuemax={LAB_PROJECTS.length}
        aria-valuenow={front + 1}
        aria-valuetext={currentProject.title}
        onKeyDown={onKeyDown}
        onFocus={(e) => {
          stateRef.current.still = e.currentTarget.matches(':focus-visible')
        }}
        onBlur={() => {
          stateRef.current.still = false
          stateRef.current.to = null
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="absolute inset-0 cursor-grab active:cursor-grabbing select-none focus-ring"
        style={{ touchAction: 'pan-y' }}
      >
        <canvas
          ref={canvasRef}
          className={`block w-full h-full transition-opacity duration-500 ${
            mode === 'on' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      {/* Fallback clean grid if WebGL2 is unavailable */}
      {mode === 'off' && (
        <div className="relative z-10 max-w-6xl mx-auto px-5 py-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {LAB_PROJECTS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectProject(p)}
              className="ink-box rounded-lg p-3 text-left cursor-pointer hover:-translate-y-1 transition-transform"
            >
              {p.image && (
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full aspect-square object-cover rounded mb-2 border border-[var(--ink)]"
                />
              )}
              <div className="font-bold text-sm">{p.title}</div>
              <div className="font-mono-ui text-xs text-[var(--muted)]">{p.tags.join(' · ')}</div>
            </button>
          ))}
        </div>
      )}

      {/* Bottom Interactive HUD Bar */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pb-7 pt-4 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--surface)]/95 border-[1.5px] border-[var(--ink)] shadow-[2px_2px_0_var(--ink)]">
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Previous poster"
            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#E3F545] hover:text-[#0E0E10] cursor-pointer transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => onSelectProject(currentProject)}
            className="font-mono-ui text-xs font-bold px-2 hover:text-[var(--orange)] cursor-pointer transition-colors"
          >
            {currentProject.title}
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label="Next poster"
            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#E3F545] hover:text-[#0E0E10] cursor-pointer transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        <a
          href="https://github.com/pranavlal18?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="pointer-events-auto inline-flex items-center gap-1.5 font-mono-ui text-xs font-bold px-3.5 py-2 rounded-full bg-[#E3F545] text-[#0E0E10] border-[1.5px] border-[#0E0E10] shadow-[2px_2px_0_#0E0E10] hover:-translate-y-0.5 transition-transform focus-ring"
        >
          All repos <ArrowUpRight size={14} />
        </a>
      </div>
    </section>
  )
}
