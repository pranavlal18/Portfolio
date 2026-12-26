import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, FolderOpen, X } from 'lucide-react'
import { HERO_FOLDER_WORK } from '../data/portfolio'

/*
 * Adapted from copy-any-ui's `cut-folder` hero block, themed in the PLKB Zine palette:
 * Warm paper canvas (#F3F0E8), translucent vermilion-orange ribbed folder (#FF5719),
 * acid-lime highlights (#E3F545), cobalt glow (#163FE0), and real project sheets sliding out on springs.
 */
const WIDE = { w: 800, h: 540 }
const TALL = { w: 800, h: 860 }
const FRONT = 118
const EYE = 1900
const NEAR = 440

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const mix = (a, b, t) => a + (b - a) * t
const smooth = (t) => {
  const k = clamp(t)
  return k * k * (3 - 2 * k)
}

function roundPoly(points) {
  let d = ''
  points.forEach(([x, y, r], i) => {
    const [ax, ay] = points[(i + points.length - 1) % points.length]
    const [bx, by] = points[(i + 1) % points.length]
    const toward = (tx, ty) => {
      const l = Math.hypot(tx - x, ty - y)
      const k = Math.min(r, l / 2) / l
      return `${(x + (tx - x) * k).toFixed(1)} ${(y + (ty - y) * k).toFixed(1)}`
    }
    d += `${i ? 'L' : 'M'}${toward(ax, ay)}Q${x} ${y} ${toward(bx, by)}`
  })
  return `${d}Z`
}

const backPath = ({ w, h }) =>
  roundPoly([
    [1, 1, 26],
    [252, 1, 30],
    [300, 52, 30],
    [w - 1, 52, 26],
    [w - 1, h - 1, 14],
    [1, h - 1, 14],
  ])

function frontPath({ w, h }) {
  const [top, x, r] = [FRONT, w - 176, 54]
  return `M1 ${top + 24}Q1 ${top} 25 ${top}H${x - r - 22}Q${x - r} ${top} ${x - r + 3} ${
    top + 17
  }A${r} ${r} 0 0 0 ${x + r - 3} ${top + 17}Q${x + r} ${top} ${x + r + 22} ${top}H${
    w - 25
  }Q${w - 1} ${top} ${w - 1} ${top + 24}V${h - 15}Q${w - 1} ${h - 1} ${w - 15} ${
    h - 1
  }H15Q1 ${h - 1} 1 ${h - 15}Z`
}

class Spring {
  constructor(start, pull, drag, fine = 0.0006) {
    this.at = start
    this.goal = start
    this.speed = 0
    this.pull = pull
    this.drag = drag
    this.fine = fine
  }
  step(dt, still) {
    if (still) {
      this.at = this.goal
      return false
    }
    for (let n = 0; n < 2; n++) {
      this.speed += ((this.goal - this.at) * this.pull - this.speed * this.drag) * (dt / 2)
      this.at += this.speed * (dt / 2)
    }
    if (Math.abs(this.goal - this.at) < this.fine && Math.abs(this.speed) < this.fine * 8) {
      this.at = this.goal
      this.speed = 0
      return false
    }
    return true
  }
}

function FolderBoard({ side, tall }) {
  const size = tall ? TALL : WIDE
  const id = `plkb-folder-${side}-${tall ? 'tall' : 'wide'}`
  const d = side === 'back' ? backPath(size) : frontPath(size)
  const lamp = { 'data-lamp': '', gradientUnits: 'userSpaceOnUse', cx: 112, cy: -10 }

  return (
    <svg
      className={`cf-board ${tall ? 'cf-board-tall' : 'cf-board-wide'}`}
      data-side={side}
      viewBox={`0 0 ${size.w} ${size.h}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-board`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={side === 'back' ? '#C73909' : 'rgba(255,87,25,0.92)'} />
          <stop offset="1" stopColor={side === 'back' ? '#7D1E04' : 'rgba(218,52,8,0.95)'} />
        </linearGradient>
        <pattern id={`${id}-ribpat`} width="12" height="12" patternUnits="userSpaceOnUse">
          <rect x="2" y="0" width="2" height="12" fill="rgba(14,14,16,0.16)" />
          <rect x="0" y="0" width="1.5" height="12" fill="rgba(255,245,217,0.22)" />
        </pattern>
        <radialGradient id={`${id}-sheen`} {...lamp} r="520">
          <stop offset="0" stopColor="#FFD88A" stopOpacity="0.88" />
          <stop offset="0.4" stopColor="#FF965E" stopOpacity="0.34" />
          <stop offset="1" stopColor="#FF5719" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${id}-cut`}>
          <path d={d} />
        </clipPath>
      </defs>
      <path d={d} fill={`url(#${id}-board)`} stroke="#0E0E10" strokeWidth="3.5" />
      <path d={d} fill={`url(#${id}-sheen)`} />
      <g clipPath={`url(#${id}-cut)`}>
        <rect x="0" y="0" width={size.w} height={size.h} fill={`url(#${id}-ribpat)`} />
        {side === 'front' && (
          <path
            data-band=""
            fill="#FFF5D9"
            opacity="0.12"
            d={`M40 0h210l-${size.h * 0.52} ${size.h}h-210ZM276 0h34l-${size.h * 0.52} ${size.h}h-34Z`}
          />
        )}
        <path d={d} fill="none" stroke="rgba(255,245,217,0.45)" strokeWidth="3" />
      </g>
    </svg>
  )
}

const FOLDER_WORKS = HERO_FOLDER_WORK

export default function CutFolderHero({ onSelectProject }) {
  const rootRef = useRef(null)
  const worldRef = useRef(null)
  const flapRef = useRef(null)
  const rearRef = useRef(null)
  const lidRef = useRef(null)
  const sheetRefs = useRef([])
  const spaceRef = useRef(null)
  const actRef = useRef({ open: () => {}, look: () => {} })

  const [isOpen, setIsOpen] = useState(false)
  const [seen, setSeen] = useState(null)

  useEffect(() => {
    const el = rootRef.current
    const space = spaceRef.current
    if (!el || !space) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => {
      raf = 0
      const rect = el.getBoundingClientRect()
      const p = clamp(-rect.top / Math.max(1, rect.height))
      space.style.transform = `translate3d(0,${(p * 72).toFixed(1)}px,0) scale(${(1 - p * 0.06).toFixed(4)})`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    const el = rootRef.current
    const all = worldRef.current
    const face = flapRef.current
    const rest = rearRef.current
    const cover = lidRef.current
    const papers = sheetRefs.current.filter(Boolean)
    if (!el || !all || !face || !rest || !cover) return

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lamps = [...el.querySelectorAll('[data-lamp]')]
    const bands = [...el.querySelectorAll('[data-band]')]

    const swing = new Spring(0, 95, 14)
    const yaw = new Spring(0, 60, 13)
    const pitch = new Spring(0, 60, 13)
    const lamp = { x: new Spring(0.14, 50, 13), y: new Spring(-0.02, 50, 13) }
    const slips = papers.map((_, i) => {
      const off = Math.abs(i - 2)
      return {
        out: new Spring(0, 80 - off * 15, 12.5 - off * 1.1),
        over: new Spring(0, 160, 20),
        look: new Spring(0, 74, 15),
        x: new Spring(0, 190, 24, 0.05),
        y: new Spring(0, 190, 24, 0.05),
      }
    })

    let openState = false
    let looking = null
    let near = 0
    let unit = 1
    let box = { w: 1, h: 1, x: 0, y: 0, tall: 540, mid: 0 }
    let frame = 0
    let last = 0
    let visible = true
    let sweep = 1
    let pull = null
    let lastDark = -1
    let lastLooking = false
    let lastLx = -999
    let lastLy = -999

    const show = () => {
      const o = swing.at
      const most = Math.max(...slips.map((p) => clamp(p.look.at)))
      const low = o * 0.2 * box.tall
      const sink = mix(low, Math.max(low, box.h - box.y + 30 * unit), smooth(most))
      const lean = 1 - most
      all.style.transform = `translateY(${sink}px) rotateX(${pitch.at * lean}deg) rotateY(${yaw.at * lean}deg)`
      face.style.transform = `translateZ(${34 * unit}px) rotateX(${-o * 37}deg)`
      rest.style.transform = `rotateX(${o * 5}deg)`

      papers.forEach((paper, i) => {
        const p = slips[i]
        const k = i - 2
        const t = p.out.at
        const v = p.look.at
        const h = p.over.at * clamp(t)
        const fanStep = Math.min(186, Math.max(108, (box.w - 300 * unit - 32) / (4 * unit)))
        const topBarClear = box.w < 700 ? 116 : 92
        const cardBaseTop = box.y + 0.2 * box.tall + 84 * unit
        const yBase = Math.min(308, Math.max(175, (cardBaseTop - topBarClear) / unit))
        const fan = {
          x: mix(k * 16, k * fanStep, t) * unit,
          y: mix(-k * 4 + Math.abs(k) * 3, -(yBase - k * k * 14) - h * 28, t) * unit,
          turn: mix(k * 0.6, k * 6.0 * (1 - h * 0.4), t),
        }
        const size = 400 * unit
        const zoom = EYE / (EYE - NEAR)
        const room = Math.min(box.h - (box.w < 700 ? 270 : 220), (box.w - 64) / 0.75, 560)
        const full = {
          y: box.h * 0.5 - (box.w < 700 ? 44 : 24) - box.mid - sink,
          scale: room / size / zoom,
        }
        const held = smooth(v)
        const rise = Math.sin(clamp(v) * Math.PI) * (1 - held) * -55 * unit
        const x = mix(fan.x, 0, v) + p.x.at
        const y = mix(fan.y, full.y, v) + p.y.at + rise
        const baseZ = (6 + i * 4.5) * unit
        const hoverLift = h > 0.05 && most < 0.05 ? Math.min(28 * unit - baseZ, h * 24 * unit) : 0
        const z = baseZ + hoverLift + smooth((v - 0.25) / 0.75) * NEAR
        paper.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotate(${mix(fan.turn, 0, v)}deg) scale(${mix(1 + h * 0.03, full.scale, v)})`
        paper.style.setProperty('--dim', `${clamp((1 - clamp(t)) * 0.24 + (most - clamp(v)) * 0.6)}`)
        paper.style.zIndex = `${Math.round(v > 0.05 ? 40 : i + 1)}`
      })

      const lx = +(lamp.x.at * 800).toFixed(1)
      const ly = +(lamp.y.at * (box.tall / unit)).toFixed(1)
      if (Math.abs(lx - lastLx) > 0.2 || Math.abs(ly - lastLy) > 0.2) {
        lastLx = lx
        lastLy = ly
        for (const b of bands) {
          b.setAttribute('transform', `translate(${(lamp.x.at * 620).toFixed(1)} 0)`)
        }
        for (const g of lamps) {
          g.setAttribute('cx', `${lx}`)
          g.setAttribute('cy', `${ly}`)
        }
      }
      const nextDark = clamp(most)
      if (Math.abs(nextDark - lastDark) > 0.002) {
        lastDark = nextDark
        el.style.setProperty('--dark', `${nextDark}`)
      }
      const isLooking = nextDark > 0.01
      if (isLooking !== lastLooking) {
        lastLooking = isLooking
        el.dataset.looking = isLooking ? 'true' : 'false'
      }
    }

    const step = (now) => {
      const dt = Math.min(0.033, (now - (last || now - 16)) / 1000)
      last = now
      let busy = pull !== null
      if (sweep < 1) {
        sweep = Math.min(1, sweep + dt / 2)
        const t = smooth(sweep)
        lamp.x.goal = mix(1.12, 0.14, t)
        lamp.y.goal = mix(0.24, -0.02, t) - Math.sin(t * Math.PI) * 0.14
        busy = true
      }
      if (pull?.what !== 'lid') swing.goal = openState ? 1 : near * 0.14
      const moving = [swing, yaw, pitch, lamp.x, lamp.y].map((k) => k.step(dt, still))
      slips.forEach((p, i) => {
        p.out.goal = looking === null || looking === i ? clamp(swing.goal, 0, 1.05) : 0
        p.look.goal = looking === i ? 1 : 0
        for (const k of [p.out, p.over, p.look, p.x, p.y]) moving.push(k.step(dt, still))
      })
      show()
      busy ||= moving.some(Boolean)
      frame = busy && visible && !document.hidden ? requestAnimationFrame(step) : 0
      if (!frame) last = 0
    }

    const wake = () => {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(step)
    }

    const measure = () => {
      const w = all.offsetWidth
      unit = w / 800
      box = {
        w: el.clientWidth,
        h: el.clientHeight,
        x: all.offsetLeft,
        y: all.offsetTop,
        tall: all.offsetHeight,
        mid: all.offsetTop + (papers[0]?.offsetTop ?? 0) + 200 * unit,
      }
      if (!frame) show()
    }

    actRef.current = {
      open: (next) => {
        openState = next
        if (!next) looking = null
        setIsOpen(next)
        if (!next) setSeen(null)
        wake()
      },
      look: (i) => {
        looking = i
        if (i !== null) {
          openState = true
          setIsOpen(true)
        }
        setSeen(i)
        wake()
      },
    }

    const which = (e) => papers.indexOf(e.currentTarget)
    const down = (e) => {
      if (e.button) return
      const i = which(e)
      const what = i < 0 ? 'lid' : i
      if (what === 'lid' && looking !== null) return
      e.currentTarget.setPointerCapture(e.pointerId)
      pull = { what, x: e.clientX, y: e.clientY, from: swing.goal, moved: false }
    }
    const move = (e) => {
      const home = el.getBoundingClientRect()
      const x = e.clientX - home.left
      const y = e.clientY - home.top
      sweep = 1
      lamp.x.goal = clamp((x - box.x) / (800 * unit), -0.25, 1.25)
      lamp.y.goal = clamp((y - box.y) / box.tall, -0.35, 1.1)
      if (!still && e.pointerType === 'mouse') {
        yaw.goal = clamp(x / box.w - 0.5, -0.5, 0.5) * 16
        pitch.goal = clamp(0.5 - y / box.h, -0.5, 0.5) * 9
        const inside = Math.abs(x - box.w / 2) < 430 * unit && y > box.y - 20 && y < box.y + box.tall
        near = inside ? 1 - 0.65 * clamp((y - box.y) / box.tall) : 0
      }
      if (pull) {
        const dx = e.clientX - pull.x
        const dy = e.clientY - pull.y
        if (Math.hypot(dx, dy) > 6) pull.moved = true
        if (pull.moved && pull.what === 'lid') {
          swing.goal = clamp(pull.from + dy / (210 * unit), -0.03, 1.08)
        } else if (pull.moved && typeof pull.what === 'number') {
          slips[pull.what].x.goal = dx
          slips[pull.what].y.goal = dy
        }
      }
      wake()
    }
    const up = (e) => {
      if (!pull) return
      const { what, moved, from } = pull
      const dy = e.clientY - pull.y
      pull = null
      if (what === 'lid') {
        if (moved) actRef.current.open(from > 0.5 ? swing.goal > 0.72 : swing.goal > 0.3)
      } else {
        slips[what].x.goal = slips[what].y.goal = 0
        if (moved && e.type === 'pointerup') {
          if (looking === what && dy > 50) actRef.current.look(null)
          else if (looking !== what && dy < -36) actRef.current.look(what)
        }
      }
      if (moved) {
        const swallow = (c) => {
          c.preventDefault()
          c.stopImmediatePropagation()
        }
        window.addEventListener('click', swallow, { capture: true, once: true })
        setTimeout(() => window.removeEventListener('click', swallow, { capture: true }), 60)
      }
      wake()
    }
    const enter = (e) => {
      if (e.pointerType === 'mouse') slips[which(e)].over.goal = 1
      wake()
    }
    const leave = (e) => {
      slips[which(e)].over.goal = 0
      wake()
    }
    const out = () => {
      yaw.goal = pitch.goal = near = 0
      wake()
    }

    const onKey = (e) => {
      if (e.key === 'Escape' && looking !== null) actRef.current.look(null)
    }

    measure()
    show()
    wake()

    const fit = new ResizeObserver(measure)
    fit.observe(el)
    const eye = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      wake()
    })
    eye.observe(el)

    const grips = [cover, ...papers]
    for (const g of grips) {
      g.addEventListener('pointerdown', down)
      g.addEventListener('pointerup', up)
      g.addEventListener('pointercancel', up)
    }
    for (const p of papers) {
      p.addEventListener('pointerenter', enter)
      p.addEventListener('pointerleave', leave)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', out)
    window.addEventListener('keydown', onKey)
    document.addEventListener('visibilitychange', wake)

    return () => {
      cancelAnimationFrame(frame)
      fit.disconnect()
      eye.disconnect()
      for (const g of grips) {
        g.removeEventListener('pointerdown', down)
        g.removeEventListener('pointerup', up)
        g.removeEventListener('pointercancel', up)
      }
      for (const p of papers) {
        p.removeEventListener('pointerenter', enter)
        p.removeEventListener('pointerleave', leave)
      }
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', out)
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', wake)
    }
  }, [])

  const currentSheet = seen !== null ? FOLDER_WORKS[seen] : null

  return (
    <section
      id="home"
      ref={rootRef}
      className="cf-hero border-b-2 border-[var(--ink)]"
      aria-label="Interactive project folder showcase"
    >
      {/* Subtle cobalt & lime background collage wash */}
      <div className="cf-glow" aria-hidden="true" />
      <div className="cf-veil" aria-hidden="true" />

      {/* Top instruction eyebrow */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-6 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        <div className="inline-flex items-center gap-2 font-mono-ui text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[var(--surface)] border-[1.5px] border-[var(--ink)] shadow-[2px_2px_0_var(--ink)]">
          <FolderOpen size={13} className="text-[var(--orange)]" />
          <span>{isOpen ? 'Pick any sheet or close folder' : 'Click or pull the folder to open'}</span>
        </div>

        <button
          type="button"
          onClick={() => actRef.current.open(!isOpen)}
          className="pointer-events-auto font-mono-ui text-xs font-bold uppercase px-3 py-1.5 rounded bg-[#E3F545] text-[#0E0E10] border-[1.5px] border-[#0E0E10] shadow-[2px_2px_0_#0E0E10] cursor-pointer hover:-translate-y-0.5 transition-transform focus-ring"
        >
          {isOpen ? 'Close Folder' : 'Open Folder'}
        </button>
      </div>

      {/* 3D Perspective Folder Stage */}
      <div ref={spaceRef} className="cf-space">
        <div className="cf-world" ref={worldRef}>
          <div className="cf-back" ref={rearRef}>
            <FolderBoard side="back" />
            <FolderBoard side="back" tall />
          </div>

          {FOLDER_WORKS.map((work, i) => (
            <button
              key={work.id}
              type="button"
              ref={(node) => {
                sheetRefs.current[i] = node
              }}
              aria-label={`Inspect ${work.title}`}
              onClick={() => {
                if (!isOpen) {
                  actRef.current.open(true)
                  return
                }
                if (seen === i) {
                  onSelectProject(work)
                } else {
                  actRef.current.look(i)
                }
              }}
              className="cf-sheet focus-ring"
            >
              <div className="w-full h-full rounded-[6px] overflow-hidden border-2 border-[#0E0E10] bg-[#FAF8F2] shadow-xl flex flex-col">
                <div
                  className={`px-2.5 py-2 bg-[#FAF8F2] text-[#0E0E10] border-b-2 border-[#0E0E10] text-left shrink-0 flex flex-col gap-0.5 ${
                    i < FOLDER_WORKS.length - 1 ? 'pr-[calc(var(--u)*104)] sm:pr-[calc(var(--u)*92)]' : ''
                  }`}
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="font-mono-ui text-[max(9px,calc(var(--u)*10.5))] font-bold px-1.5 py-0.5 rounded bg-[#E3F545] text-[#0E0E10] border border-[#0E0E10] leading-none shrink-0">
                      0{i + 1}
                    </span>
                    <span className="font-mono-ui text-[max(7.5px,calc(var(--u)*9))] text-neutral-600 truncate leading-none">
                      {(work.heroTags || work.tags).slice(0, 2).join(' · ')}
                    </span>
                  </div>
                  <div className="font-display text-[max(10.5px,calc(var(--u)*18.5))] leading-[0.98] mt-0.5">
                    {work.title}
                  </div>
                  {work.heroSubtitle && (
                    <div className="font-mono-ui text-[max(7.5px,calc(var(--u)*9))] text-neutral-700 leading-[1.15] line-clamp-2">
                      {work.heroSubtitle}
                    </div>
                  )}
                </div>
                <div
                  className={`flex-1 relative overflow-hidden ${
                    work.id === 'fridge'
                      ? 'bg-[#245C45] flex items-center justify-center p-[calc(var(--u)*18)]'
                      : work.id === 'dudhwala'
                      ? 'bg-[#2C3B4D]'
                      : 'bg-[#0E0E10]'
                  }`}
                >
                  <img
                    src={work.image}
                    alt={work.title}
                    width={work.id === 'fridge' || work.id === 'dudhwala' ? 512 : 600}
                    height={work.id === 'fridge' || work.id === 'dudhwala' ? 512 : 800}
                    fetchPriority={i === 4 ? 'high' : 'auto'}
                    decoding={i === 4 ? 'sync' : 'async'}
                    className={`w-full h-full ${
                      work.id === 'fridge'
                        ? 'object-contain'
                        : work.id === 'dudhwala'
                        ? 'object-cover object-top'
                        : 'object-cover'
                    }`}
                    draggable="false"
                  />
                </div>
              </div>
            </button>
          ))}

          <div className="cf-front" ref={flapRef}>
            <FolderBoard side="front" />
            <FolderBoard side="front" tall />
            <div className="cf-label-title font-display">PRANAV LAL</div>
            <div className="cf-label-meta font-mono-ui">
              <span>ARCHIVE · 2027</span>
            </div>
            <button
              ref={lidRef}
              type="button"
              aria-label={isOpen ? 'Close project folder' : 'Open project folder'}
              aria-expanded={isOpen}
              onClick={() => actRef.current.open(!isOpen)}
              className="cf-lid-hit focus-ring"
            />
          </div>
        </div>
      </div>

      {/* Caption controls when inspecting a pulled-out sheet */}
      {currentSheet && (
        <div className="cf-caption" data-on="">
          <button
            type="button"
            aria-label="Previous sheet"
            onClick={() => actRef.current.look((seen - 1 + FOLDER_WORKS.length) % FOLDER_WORKS.length)}
            className="cf-cap-btn"
          >
            <ArrowLeft size={18} />
          </button>
          <div className="text-center px-2 min-w-0">
            <div className="font-display text-xl leading-none text-[var(--ink)]">
              {currentSheet.title}
            </div>
            <div className="font-mono-ui text-xs text-[var(--muted)] mt-1">
              {(currentSheet.heroTags || currentSheet.tags).join(' · ')}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onSelectProject(currentSheet)}
            className="font-mono-ui text-xs font-bold px-3 py-2 rounded bg-[#FF5719] text-[#0E0E10] border-[1.5px] border-[#0E0E10] inline-flex items-center gap-1 cursor-pointer shrink-0"
          >
            Case <ArrowUpRight size={13} />
          </button>
          <button
            type="button"
            aria-label="Next sheet"
            onClick={() => actRef.current.look((seen + 1) % FOLDER_WORKS.length)}
            className="cf-cap-btn"
          >
            <ArrowRight size={18} />
          </button>
          <button
            type="button"
            aria-label="Put sheet back"
            onClick={() => actRef.current.look(null)}
            className="cf-cap-btn"
          >
            <X size={18} />
          </button>
        </div>
      )}
    </section>
  )
}
