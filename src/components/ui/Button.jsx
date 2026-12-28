const styles = {
  sun: 'bg-sun text-ink hover:bg-ink hover:text-white',
  ink: 'bg-ink text-white hover:bg-sun hover:text-ink',
}

export default function Button({ href, variant = 'sun', className = '', children, ...props }) {
  const Tag = href ? 'a' : 'button'
  return (
    <Tag
      href={href}
      className={`inline-block cursor-pointer rounded-full px-7 py-3 font-bold transition-all duration-200 hover:shadow-[0_0_24px_rgba(255,182,39,0.5)] ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
