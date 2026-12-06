import Link from 'next/link'

interface PrimaryButtonProps {
  label: string
  href: string
  variant?: 'green' | 'coral' | 'white' | 'outline-white'
}

export function PrimaryButton({ label, href, variant = 'green' }: PrimaryButtonProps) {
  const isExternal = href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')
  const variantClass =
    variant === 'coral'
      ? ' is-coral'
      : variant === 'white'
        ? ' is-white'
        : variant === 'outline-white'
          ? ' is-outline-white'
          : ''
  const className = `primary-button${variantClass}`

  const inner = (
    <span className="button-text-mask">
      <span className="button-text">{label}</span>
      <span aria-hidden="true" className="button-text is-hover">
        {label}
      </span>
    </span>
  )

  if (isExternal) {
    return (
      <a href={href} className={className} rel="noopener noreferrer">
        {inner}
      </a>
    )
  }

  return (
    <Link href={href} className={className}>
      {inner}
    </Link>
  )
}
