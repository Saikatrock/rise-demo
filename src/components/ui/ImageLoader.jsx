export default function ImageLoader({ label = 'Loading image' }) {
  return (
    <span role="status" aria-label={label} className="image-loader" aria-live="polite">
      <span aria-hidden="true" className="image-loader__ring" />
      <span aria-hidden="true" className="image-loader__ring image-loader__ring--delay" />
    </span>
  )
}
