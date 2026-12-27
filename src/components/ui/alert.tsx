import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export type AlertVariant = 'default' | 'info' | 'warning' | 'destructive'

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant
}

export function Alert({ className, variant = 'default', role = 'note', ...props }: AlertProps) {
  return <div role={role} className={cn('ui-alert', `ui-alert--${variant}`, className)} {...props} />
}

export function AlertTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h4 className={cn('ui-alert-title', className)} {...props} />
}

export function AlertDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('ui-alert-description', className)} {...props} />
}
