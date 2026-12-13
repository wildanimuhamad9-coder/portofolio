import { type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { DotLottieReact } from '@lottiefiles/dotlottie-react'
import type { DotLottie } from '@lottiefiles/dotlottie-react'
import { useAlienHover } from '../utils/useAlienHover'

/*
  Link atau tombol biasa. Saat kursor digeser ke atasnya (hover):
  - berubah jadi kotak pil hitam mengkilap dengan cahaya ungu (CSS .hover-alien)
  - alien naik dari balik kotak (frame 0–60 animasi "Alien Button")
  Saat kursor pergi, alien turun lagi dan semuanya kembali biasa.
  Dipakai di menu navigasi dan tombol-tombol Portfolio Showcase.
*/
const SRC = 'lottie/alien-pop.lottie'

function Anim({ setup }: { setup: (d: DotLottie | null) => void }) {
  return (
    <span className="hover-alien-anim" aria-hidden>
      <DotLottieReact src={SRC} autoplay={false} dotLottieRefCallback={setup} />
    </span>
  )
}

type AProps = { as?: 'a'; children: ReactNode } & ComponentPropsWithoutRef<'a'>
type BProps = { as: 'button'; children: ReactNode } & ComponentPropsWithoutRef<'button'>

export default function HoverAlien(props: AProps | BProps) {
  const { setup, enter, leave } = useAlienHover()
  const events = { onPointerEnter: enter, onPointerLeave: leave, onFocus: enter, onBlur: leave }
  if (props.as === 'button') {
    const { as: _as, className = '', children, ...rest } = props
    return (
      <button {...rest} {...events} className={`hover-alien ${className}`}>
        <Anim setup={setup} />{children}
      </button>
    )
  }
  const { as: _as, className = '', children, ...rest } = props
  return (
    <a {...rest} {...events} className={`hover-alien ${className}`}>
      <Anim setup={setup} />{children}
    </a>
  )
}
