import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/utils'

export function Empty({
  icon,
  title,
  description,
  action,
  className,
  ...props
}: {
  icon?: ReactNode
  title: string
  description?: string
  action?: ReactNode
} & HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('ui-empty', className)} {...props}>
      {icon && <div className="ui-empty-icon" aria-hidden="true">{icon}</div>}
      <p className="ui-empty-title">{title}</p>
      {description && <p className="ui-empty-description">{description}</p>}
      {action && <div className="ui-empty-action">{action}</div>}
    </div>
  )
}
