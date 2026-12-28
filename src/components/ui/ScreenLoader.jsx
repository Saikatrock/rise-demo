import ImageLoader from './ImageLoader'

export default function ScreenLoader({ label = 'Loading home page' }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1A1A1A]" role="status" aria-label={label}>
      <ImageLoader label={label} />
    </div>
  )
}
