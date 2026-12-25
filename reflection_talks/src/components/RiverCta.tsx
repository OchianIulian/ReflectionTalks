import type { ReactNode } from 'react'
import RiverLink from './RiverLink'

type RiverCtaProps = {
  to?: string
  morph?: string
  className?: string
  children: ReactNode
}

// The site's own "go to this page" button: the label, then a small river that runs into an arrow.
// Inside a card that is already a link, leave out `to`: it then renders as a plain span.
export default function RiverCta({ to, morph, className, children }: RiverCtaProps) {
  const cls = className ? `river-cta ${className}` : 'river-cta'
  const inner = (
    <>
      <span>{children}</span>
      <svg className="river-cta__flow" viewBox="0 0 54 20" aria-hidden="true">
        <path className="river-cta__wave" pathLength={100} d="M2 10c4-5.5 8-5.5 12 0s8 5.5 12 0 8-5.5 12 0h13" />
        <path d="M46 5l5 5-5 5" />
      </svg>
    </>
  )
  if (!to) return <span className={cls}>{inner}</span>
  return (
    <RiverLink to={to} morph={morph} className={cls}>
      {inner}
    </RiverLink>
  )
}
