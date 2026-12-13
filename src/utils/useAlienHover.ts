import { useRef } from 'react'
import type { DotLottie } from '@lottiefiles/dotlottie-react'

const END = 60 // frame 0 = alien sembunyi, frame 60 = alien sudah naik

/** Memutar alien naik saat hover dan turun saat kursor pergi. */
export function useAlienHover() {
  const player = useRef<DotLottie | null>(null)
  const setup = (d: DotLottie | null) => {
    player.current = d
    if (!d) return
    d.addEventListener('load', () => { d.setLoop(false); d.setSegment(0, END); d.setFrame(0) })
  }
  const run = (mode: 'forward' | 'reverse') => {
    const d = player.current
    if (!d || !d.isLoaded) return
    d.setLoop(false)
    d.setSegment(0, END)
    d.setMode(mode)
    d.play()
  }
  const enter = () => { if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) run('forward') }
  const leave = () => run('reverse')
  return { setup, enter, leave }
}
