export default function ServiceCard({ title, text, image, onSelect }) {
  return (
    <button type="button" onClick={onSelect} data-reveal className="block w-full cursor-pointer text-left">
      <div className="group relative h-56 overflow-hidden rounded-2xl bg-ink shadow-xl sm:h-[25rem] sm:rounded-[2rem]">
        <img src={image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/10 transition-colors duration-500 group-hover:from-black/75" />
        <div className="absolute inset-x-2 bottom-4 text-center text-white sm:inset-x-4 sm:bottom-10">
          <h3 className="font-headline text-base leading-tight uppercase sm:text-3xl">{title}</h3>
          <p className="mx-auto mt-2 max-w-sm text-[11px] leading-snug text-white/90 sm:mt-3 sm:text-sm sm:leading-relaxed">{text}</p>
        </div>
      </div>
    </button>
  )
}
