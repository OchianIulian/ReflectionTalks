import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { useRiverNavigate } from '../lib/useRiverNavigate'

type RiverLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string
  morph?: string // the photo on this page that grows into the next page
}

// A normal link (opens in a new tab with Cmd/Ctrl as usual), with the river transition on a plain click.
export default function RiverLink({ to, morph, onClick, children, ...rest }: RiverLinkProps) {
  const go = useRiverNavigate()
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    go(to, morph)
  }
  return (
    <Link to={to} onClick={handle} {...rest}>
      {children}
    </Link>
  )
}
