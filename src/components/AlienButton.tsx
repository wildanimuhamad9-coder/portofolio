import { type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { DotLottieReact } from '@lottiefiles/dotlottie-react'
import { useAlienHover } from '../utils/useAlienHover'

/*
  Tombol gaya "Alien Button" (animasi Lottie dari LottieFiles, Lottie Simple License).
  - Animasi ukurannya 1379 x 1379. Bentuk tombolnya lebar 860 dan tinggi 236,
    dengan titik tengah di (690, 765).
  - Kanvas animasi ditaruh di atas tombol dan diperbesar/diperkecil supaya
    gambar tombolnya pas dengan kotak <a>. Teks label ditulis sendiri di atasnya.
  - Frame 0      : diam (alien sembunyi di balik tombol)
  - Frame 0–60   : alien naik saat kursor digeser ke tombol, turun lagi saat kursor pergi
*/
const SRC = 'lottie/alien.lottie'

type Props = {
  href: string
  children: ReactNode
  /** lebar tombol, misalnya '200px' atau 'clamp(...)' */
  width?: string
  className?: string
  external?: boolean
}

export default function AlienButton({ href, children, width = '200px', className = '', external }: Props) {
  // alien naik saat hover, turun saat kursor pergi (sama seperti menu navigasi)
  const { setup, enter, leave } = useAlienHover()

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith('#')) { e.preventDefault(); window.dispatchEvent(new CustomEvent('scroll-to', { detail: href })) }
  }

  return (
    <a
      href={href}
      data-alien
      className={`alien-btn ${className}`}
      style={{ '--w': width } as CSSProperties}
      onClick={onClick}
      onPointerEnter={enter} onPointerLeave={leave} onFocus={enter} onBlur={leave}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      <span className="alien-anim" aria-hidden>
        <DotLottieReact src={SRC} autoplay={false} dotLottieRefCallback={setup} renderConfig={{ autoResize: true }} />
      </span>
      <span className="alien-label">{children}</span>
    </a>
  )
}
