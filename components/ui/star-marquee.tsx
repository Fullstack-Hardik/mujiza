'use client'

import { Sparkles } from 'lucide-react'

const DEFAULT_ITEMS = [
  'Civil & Infrastructure',
  'Structural Engineering',
  'Architectural & Master Planning',
  '3D / 4D BIM Modelling',
  'MEP & HVAC Design',
  'Mechanical & Piping',
  'FEA & Design Analysis',
  'UAE Front-End • India Back-End'
]

export interface StarMarqueeProps {
  items?: string[]
  speedSeconds?: number
  className?: string
}

export default function StarMarquee({
  items = DEFAULT_ITEMS,
  speedSeconds = 16,
  className = ''
}: StarMarqueeProps) {
  return (
    <div
      className={`relative w-full overflow-hidden border-y border-[#121212]/12 bg-[#121212] py-4 text-[#f8f6f1] select-none ${className}`}
      aria-label='Engineering disciplines marquee'
    >
      <style>{`
        @keyframes star-marquee-scroll {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .star-marquee-track {
          display: flex;
          width: max-content;
          will-change: transform;
          animation: star-marquee-scroll var(--marquee-duration, 16s) linear infinite;
        }
        .star-marquee-track:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .star-marquee-track {
            animation: none;
          }
        }
      `}</style>
      <div
        className='star-marquee-track items-center'
        style={{ '--marquee-duration': `${speedSeconds}s` } as React.CSSProperties}
      >
        {[0, 1].map(loop => (
          <div key={loop} className='flex shrink-0 items-center'>
            {items.map((item, idx) => (
              <div key={`${loop}-${idx}`} className='flex items-center'>
                <span
                  className='px-7 text-sm font-bold tracking-[0.14em] uppercase md:text-base'
                  style={{ fontFamily: 'var(--font-syne), var(--font-archivo), sans-serif' }}
                >
                  {item}
                </span>
                <Sparkles
                  aria-hidden='true'
                  className='size-4 shrink-0 text-[#d24b3e]'
                  strokeWidth={2.2}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
