const Pane = ({ x, y, w = 90, h = 100, glow }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="4" fill={glow ? '#ffd67a' : '#8fd0ee'} stroke="#fff" strokeWidth="8" />
    <path d={`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`} stroke="#fff" strokeWidth="5" />
  </g>
)

const bulbs = ['#ff5a5f', '#ffb627', '#4cc9f0', '#80ed99']

/** Original placeholder art. Swap for your own photo or video. */
export default function HouseScene({ night = false, whole = false, className = '' }) {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio={whole ? 'xMidYMax meet' : 'xMidYMax slice'} overflow={whole ? 'visible' : 'hidden'} className={className} aria-hidden="true">
      {/* "whole" keeps the full house visible; the page supplies the sky. */}
      {!whole && <rect width="800" height="500" fill={night ? '#10264a' : '#bfe3f5'} />}
      <circle cx="660" cy="90" r="46" fill={night ? '#f4f1de' : '#ffb627'} />
      <path d="M-2000 420H0V500H-2000ZM800 405H2800V500H800Z" fill={night ? '#0f3b33' : '#6dbf8b'} />
      <path d="M0 420Q200 370 420 420T800 405V500H0Z" fill={night ? '#0f3b33' : '#6dbf8b'} />
      <path d="M180 240L400 100L620 240Z" fill={night ? '#3a2f4f' : '#d9604c'} />
      <rect x="210" y="235" width="380" height="220" fill={night ? '#52618a' : '#fff3dc'} />
      <Pane x={245} y={270} glow={night} />
      <Pane x={465} y={270} glow={night} />
      <rect x="370" y="345" width="60" height="110" rx="30" fill="#0b2038" />
      {night &&
        Array.from({ length: 23 }, (_, i) => {
          const x = 180 + i * 20
          const y = 244 - (140 * (220 - Math.abs(x - 400))) / 220
          return <circle key={i} data-bulb cx={x} cy={y} r="7" fill={bulbs[i % 4]} />
        })}
    </svg>
  )
}
