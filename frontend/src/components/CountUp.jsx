import { useEffect, useState } from 'react'

const DURATION = 800 // milliseconds

// A number that counts up from 0 to its value. decimals = digits after the point.
function CountUp({ value, decimals = 0 }) {
  const [part, setPart] = useState(0) // how much of the value is shown, 0 to 1

  useEffect(() => {
    const start = performance.now()
    let frame = requestAnimationFrame(step)

    function step(now) {
      const next = Math.min((now - start) / DURATION, 1)
      setPart(next)
      if (next < 1) frame = requestAnimationFrame(step)
    }

    return () => cancelAnimationFrame(frame)
  }, [value])

  return (value * part).toFixed(decimals)
}

export default CountUp
