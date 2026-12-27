import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

export interface ModalDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  closeLabel: string
  children: ReactNode
  className?: string
}

export function ModalDialog({
  open,
  onOpenChange,
  title,
  description,
  closeLabel,
  children,
  className,
}: ModalDialogProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    else if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className={cn('ui-dialog', className)}
      aria-label={title}
      onClose={() => onOpenChange(false)}
      onClick={event => {
        if (event.target === event.currentTarget) onOpenChange(false)
      }}
    >
      <div className="ui-dialog-panel">
        <div className="ui-dialog-header">
          <div>
            <h2 className="ui-dialog-title">{title}</h2>
            {description && <p className="ui-dialog-description">{description}</p>}
          </div>
          <button
            type="button"
            className="ui-dialog-close"
            aria-label={closeLabel}
            onClick={() => onOpenChange(false)}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="ui-dialog-body">{children}</div>
      </div>
    </dialog>
  )
}
