import { useCallback, useEffect, useState } from 'react'

export function usePlayer(length: number, delay = 1500) {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)

  const goTo = useCallback((i: number) => setStep(Math.max(0, Math.min(i, length - 1))), [length])
  const reset = useCallback(() => { setStep(0); setPlaying(false) }, [])
  const toggle = () => {
    if (!playing && step === length - 1) setStep(0)
    setPlaying(!playing)
  }

  useEffect(() => {
    if (!playing) return
    if (step >= length - 1) return setPlaying(false)
    const timer = setTimeout(() => goTo(step + 1), delay)
    return () => clearTimeout(timer)
  }, [playing, step, length, delay, goTo])

  return { step, playing, goTo, reset, toggle }
}
