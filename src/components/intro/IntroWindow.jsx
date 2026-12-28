import { useState } from 'react'

export default function IntroWindow({ night, eyebrow, title, onSelect }) {
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <button
      data-window
      onClick={onSelect}
      className="group relative flex min-h-[50svh] w-full min-w-0 flex-1 cursor-pointer items-center justify-center overflow-hidden text-center focus-visible:outline-4 focus-visible:outline-sun md:min-h-0 md:w-1/2"
    >
      {!imageLoaded && (
        <span role="status" aria-label={`Loading ${title} image`} className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center bg-[#1A1A1A]">
          <span aria-hidden="true" className="h-8 w-8 animate-spin rounded-full border-[3px] border-white/30 border-t-sun" />
        </span>
      )}
      <img
        src={night ? '/images/snowy-christmas-lights.png' : '/images/window-cleaning-facade.png'}
        alt=""
        aria-hidden="true"
        onLoad={() => setImageLoaded(true)}
        onError={() => setImageLoaded(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-focus-visible:scale-110 ${night ? 'object-[68%_center] md:object-center' : 'object-[64%_center] md:object-center'}`}
      />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 transition-opacity duration-500 group-hover:opacity-75 group-focus-visible:opacity-75" style={{ backgroundColor: 'rgba(0, 0, 0, 0.16)', backgroundImage: night ? 'linear-gradient(270deg, rgba(5, 12, 24, 0.86) 0%, rgba(11, 32, 56, 0.48) 42%, rgba(11, 32, 56, 0.28) 100%)' : 'linear-gradient(90deg, rgba(5, 12, 24, 0.86) 0%, rgba(11, 32, 56, 0.48) 42%, rgba(11, 32, 56, 0.28) 100%)' }} />
      <span className="relative z-10 flex w-full max-w-4xl flex-col items-center px-5 py-10 text-white sm:px-8">
        <span className="mb-3 font-display text-base font-extrabold tracking-[0.18em] text-sun uppercase sm:text-xl">{eyebrow}</span>
        <span className="font-display text-[clamp(2.75rem,6vw,5.75rem)] leading-[0.86] font-black tracking-[-0.065em] uppercase drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)]">
          {title}
        </span>
        <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border-2 border-sun bg-transparent px-4 py-2 font-display text-xs font-extrabold tracking-wide text-white uppercase shadow-lg transition-[background-color,color,transform] duration-300 group-hover:bg-sun group-hover:text-ink group-focus-visible:bg-sun group-focus-visible:text-ink group-hover:scale-105 group-focus-visible:scale-105 sm:px-5 sm:py-2.5 sm:text-sm">
          Enter <span aria-hidden="true" className="text-base leading-none">→</span>
        </span>
      </span>
    </button>
  )
}
