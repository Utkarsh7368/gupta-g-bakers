import { useState, useEffect } from 'react'

export default function useCountUp(target, duration = 2000, containerRef) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const el = containerRef?.current
    if (!el) return

    let started = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true
          const step = target / (duration / 16)
          let current = 0
          const animate = () => {
            current += step
            if (current < target) {
              setCount(Math.floor(current))
              requestAnimationFrame(animate)
            } else {
              setCount(target)
            }
          }
          requestAnimationFrame(animate)
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration, containerRef])

  return count
}
