import { Suspense, useEffect, useRef, useState } from 'react'

/**
 * Defers downloading and mounting below-the-fold sections until the visitor
 * approaches within `rootMargin` (or a matching hash link is navigated to),
 * reserving `minHeight` to avoid layout shifts.
 */
export default function LazySection({ id, minHeight, rootMargin = '250px 0px', children }) {
  const ref = useRef(null)
  const [ready, setReady] = useState(() => {
    if (typeof window === 'undefined') return false
    if (id && window.location.hash === `#${id}`) return true
    return false
  })

  useEffect(() => {
    if (ready) return
    const el = ref.current
    if (!el) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setReady(true)
          io.disconnect()
        }
      },
      { rootMargin },
    )
    io.observe(el)

    const onHash = () => {
      if (id && window.location.hash === `#${id}`) {
        setReady(true)
        io.disconnect()
      }
    }
    window.addEventListener('hashchange', onHash)

    return () => {
      io.disconnect()
      window.removeEventListener('hashchange', onHash)
    }
  }, [id, ready, rootMargin])

  return (
    <div id={id} ref={ref} style={ready ? undefined : { minHeight }}>
      {ready ? (
        <Suspense fallback={<div aria-hidden="true" style={{ minHeight }} />}>
          {children}
        </Suspense>
      ) : null}
    </div>
  )
}
