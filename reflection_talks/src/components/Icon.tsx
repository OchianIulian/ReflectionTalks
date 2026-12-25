// Thin gold line icons, after the ones on Sabina's "Your Next Destiny" poster.
const PATHS = {
  eye: (
    <>
      <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  expand: (
    <>
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
      <circle cx="12" cy="12" r="2.2" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M15.4 8.6l-2.1 4.7-4.7 2.1 2.1-4.7z" />
    </>
  ),
  crown: <path d="M3.5 8.5l4.2 3.8L12 6.5l4.3 5.8 4.2-3.8-1.8 9.5H5.3z" />,
  heart: (
    <path d="M12 19.5s-7-4.3-8.6-8.6C2.2 7.7 4.3 5 7 5c2 0 3.6 1.2 5 3 1.4-1.8 3-3 5-3 2.7 0 4.8 2.7 3.6 5.9C19 15.2 12 19.5 12 19.5z" />
  ),
  lotus: (
    <>
      <path d="M12 5.5c-2.2 2.6-2.2 6 0 8.8 2.2-2.8 2.2-6.2 0-8.8z" />
      <path d="M12 14.3c-3.2-.4-5.8-2.4-6.8-5.6 3.2.2 5.6 2.1 6.8 5.6zM12 14.3c3.2-.4 5.8-2.4 6.8-5.6-3.2.2-5.6 2.1-6.8 5.6z" />
      <path d="M4 14.5c2.2 2.6 5 3.8 8 3.8s5.8-1.2 8-3.8" />
    </>
  ),
  star: <path d="M12 3.5l1.7 6.8 6.8 1.7-6.8 1.7-1.7 6.8-1.7-6.8L3.5 12l6.8-1.7z" />,
}

export type IconName = keyof typeof PATHS

export function Icon({ name }: { name: IconName }) {
  return (
    <span className="icon" aria-hidden="true">
      <svg viewBox="0 0 24 24">{PATHS[name]}</svg>
    </span>
  )
}
