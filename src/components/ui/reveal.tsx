import type { CSSProperties, HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export type RevealVariant = 'fade' | 'blur' | 'scale' | 'mask'

export interface RevealProps extends HTMLAttributes<HTMLDivElement> {
  variant?: RevealVariant
  delay?: number
  once?: boolean
}

/**
 * Displays section content immediately from the top with zero vertical sliding,
 * keeping transitions subtle, readable, and fully accessible across viewports.
 */
export function Reveal({
  variant = 'fade',
  delay = 0,
  className,
  style,
  children,
  ...props
}: RevealProps) {
  const mergedStyle: CSSProperties = {
    ...style,
    '--reveal-delay': `${delay}ms`,
  } as CSSProperties

  return (
    <div
      data-reveal={variant}
      data-reveal-state="visible"
      className={cn('ui-reveal', className)}
      style={mergedStyle}
      {...props}
    >
      {children}
    </div>
  )
}
