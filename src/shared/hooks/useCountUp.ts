import { useState, useEffect } from "react"

export function useCountUp(
  target: number | null,
  active: boolean,
  duration = 900,
) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!active || target === null) return
    const start = Date.now()
    const startVal = Math.max(0, target - Math.round(target * 0.35))
    const tick = () => {
      const t = Math.min((Date.now() - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setCount(Math.round(startVal + (target - startVal) * eased))
      if (t < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [active, target, duration])
  return target === null ? null : count
}
