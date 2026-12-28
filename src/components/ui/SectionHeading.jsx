export default function SectionHeading({ kicker, title }) {
  return (
    <header data-reveal className="mb-12 text-center">
      <p className="text-lg font-medium">{kicker}</p>
      <h2 className="font-display text-5xl font-extrabold md:text-7xl">{title}</h2>
    </header>
  )
}
