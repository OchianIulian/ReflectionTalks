import type { CSSProperties } from 'react'
import type { Photo } from '../data/content'
import PhotoImg from './PhotoImg'

type PortraitProps = {
  photo: Photo
  lazy?: boolean
  className?: string
  style?: CSSProperties
  morph?: string // name for the river transition, given only when this photo is clicked
}

// A plain rectangle cropped close on the face, like on the Canva site,
// with a thin gold frame set behind it for a little depth.
export default function Portrait({ photo, lazy = false, className = '', style, morph }: PortraitProps) {
  return (
    <figure className={`portrait ${className}`} style={style} data-morph={morph}>
      <div className="portrait__img">
        <PhotoImg photo={photo} lazy={lazy} />
      </div>
    </figure>
  )
}
