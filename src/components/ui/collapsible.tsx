import { ChevronDown } from 'lucide-react'
import { useId } from 'react'
import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

export interface CollapsibleItemProps {
  title: ReactNode
  meta?: ReactNode
  open: boolean
  onToggle: () => void
  children: ReactNode
  className?: string
  triggerClassName?: string
  contentClassName?: string
}

export function CollapsibleItem({
  title,
  meta,
  open,
  onToggle,
  children,
  className,
  triggerClassName,
  contentClassName,
}: CollapsibleItemProps) {
  const id = useId()
  const triggerId = `${id}-trigger`
  const panelId = `${id}-panel`

  return (
    <div className={cn('ui-collapsible', open && 'is-open', className)} data-state={open ? 'open' : 'closed'}>
      <button
        id={triggerId}
        type="button"
        className={cn('ui-collapsible-trigger', triggerClassName)}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span className="ui-collapsible-heading">
          {title}
          {meta && <span className="ui-collapsible-meta">{meta}</span>}
        </span>
        <ChevronDown size={18} className="ui-collapsible-chevron" aria-hidden="true" />
      </button>
      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        className={cn('ui-collapsible-content', contentClassName)}
        aria-hidden={!open}
      >
        <div className="ui-collapsible-inner">{children}</div>
      </div>
    </div>
  )
}
