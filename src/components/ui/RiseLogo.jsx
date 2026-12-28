export default function RiseLogo({ className = '' }) {
  return <span className={`inline-flex items-center gap-1.5 text-white sm:gap-2 ${className}`}>
    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sun sm:size-9">
      <svg viewBox="0 0 32 32" aria-hidden="true" className="size-5 fill-none stroke-ink stroke-[4] sm:size-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 19 15 9a2 2 0 0 1 3 0l9 10M10 24a6 6 0 0 1 12 0" />
      </svg>
    </span>
    <span className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">R<span className="text-sun">i</span>SE</span>
  </span>
}
