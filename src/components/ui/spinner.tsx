import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export function Spinner({ className, label = 'Loading', ...props }: HTMLAttributes<HTMLSpanElement> & { label?: string }) {
  return <span role="status" aria-label={label} className={cn('ui-spinner', className)} {...props} />
}

export function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div aria-hidden="true" className={cn('ui-skeleton', className)} {...props} />
}
