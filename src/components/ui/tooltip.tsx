import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

export function Tooltip({
  content,
  children,
  className,
}: {
  content: string
  children: ReactNode
  className?: string
}) {
  return (
    <span className={cn('ui-tooltip-wrap', className)}>
      {children}
      <span role="tooltip" className="ui-tooltip-bubble">
        {content}
      </span>
    </span>
  )
}
