import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/utils'

export interface TabOption<T extends string> {
  value: T
  label: ReactNode
  icon?: ReactNode
}

export interface TabsProps<T extends string> {
  label: string
  options: readonly TabOption<T>[]
  value: T
  onValueChange: (value: T) => void
  className?: string
  idPrefix: string
}

export function TabsList<T extends string>({
  label,
  options,
  value,
  onValueChange,
  className,
  idPrefix,
}: TabsProps<T>) {
  function handleKeyDown(index: number, key: string) {
    const isRtl = typeof document !== 'undefined' && document.documentElement.dir === 'rtl'
    let nextIndex: number
    if (key === 'ArrowRight') nextIndex = (index + (isRtl ? -1 : 1) + options.length) % options.length
    else if (key === 'ArrowLeft') nextIndex = (index + (isRtl ? 1 : -1) + options.length) % options.length
    else if (key === 'Home') nextIndex = 0
    else if (key === 'End') nextIndex = options.length - 1
    else return
    const next = options[nextIndex]
    if (next) {
      onValueChange(next.value)
      document.getElementById(`${idPrefix}-tab-${next.value}`)?.focus()
    }
  }

  return (
    <div role="tablist" aria-label={label} className={cn('ui-tabs-list', className)}>
      {options.map((option, index) => {
        const selected = option.value === value
        return (
          <button
            key={option.value}
            id={`${idPrefix}-tab-${option.value}`}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={`${idPrefix}-panel-${option.value}`}
            tabIndex={selected ? 0 : -1}
            data-state={selected ? 'active' : 'inactive'}
            className="ui-tab-trigger"
            onClick={() => onValueChange(option.value)}
            onKeyDown={event => {
              if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
                event.preventDefault()
                handleKeyDown(index, event.key)
              }
            }}
          >
            {option.icon}
            <span>{option.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export interface TabPanelProps extends HTMLAttributes<HTMLDivElement> {
  idPrefix: string
  value: string
}

export function TabPanel({ idPrefix, value, className, ...props }: TabPanelProps) {
  return (
    <div
      id={`${idPrefix}-panel-${value}`}
      role="tabpanel"
      aria-labelledby={`${idPrefix}-tab-${value}`}
      tabIndex={0}
      className={cn('ui-tab-panel', className)}
      {...props}
    />
  )
}
