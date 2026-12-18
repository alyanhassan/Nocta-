import type { CSSProperties, HTMLAttributes, ReactNode } from 'react'
import { CAPTURE } from '../lib/env'
import type { Tone } from '../content'

type PhProps = {
  tone?: Tone
  label?: string
  src?: string
  alt?: string
  inline?: boolean
  className?: string
  style?: CSSProperties
  children?: ReactNode
} & Omit<HTMLAttributes<HTMLElement>, 'className' | 'style' | 'children'>

// Image placeholder. Pass `src` to use a real image instead.
export default function Ph({ tone = 'night', label, src, alt, inline = false, className = '', style, children, ...rest }: PhProps) {
  const Tag = inline ? 'span' : 'div'
  return (
    <Tag className={`ph ph--${tone} ${className}`} style={style} {...rest}>
      {src ? <img src={src} alt={alt || label || ''} loading={CAPTURE ? 'eager' : 'lazy'} decoding="async" /> : <span className="ph__grain" aria-hidden />}
      {!src && label && <span className="ph__cap">{label}</span>}
      {children}
    </Tag>
  )
}
