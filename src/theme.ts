import { useCallback, useEffect, useState } from 'react'

/**
 * Coloring schema enum using `as const` to satisfy `erasableSyntaxOnly`.
 * `System` is strictly the default initial state resolved from the OS preference;
 * users only choose between `Light` and `Dark` in the interface.
 */
export const ColorScheme = {
  System: 'system',
  Light: 'light',
  Dark: 'dark',
} as const

export type ColorScheme = (typeof ColorScheme)[keyof typeof ColorScheme]
export type ResolvedTheme = typeof ColorScheme.Light | typeof ColorScheme.Dark

export const themeStorageKey = 'eta-color-scheme'

const themeColors: Record<ResolvedTheme, string> = {
  light: '#f8fafc',
  dark: '#0f172a',
}

export function isResolvedTheme(value: string | null | undefined): value is ResolvedTheme {
  return value === ColorScheme.Light || value === ColorScheme.Dark
}

export function systemTheme(): ResolvedTheme {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return ColorScheme.Light
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? ColorScheme.Dark : ColorScheme.Light
}

export function readColorScheme(): ColorScheme {
  if (typeof window === 'undefined') return ColorScheme.System
  try {
    const stored = window.localStorage.getItem(themeStorageKey)
    if (isResolvedTheme(stored)) return stored
  } catch {
    // Storage may be unavailable in restricted contexts.
  }
  return ColorScheme.System
}

export function resolveColorScheme(scheme: ColorScheme, osTheme: ResolvedTheme = systemTheme()): ResolvedTheme {
  return scheme === ColorScheme.System ? osTheme : scheme
}

export function rememberColorScheme(theme: ResolvedTheme) {
  try {
    window.localStorage.setItem(themeStorageKey, theme)
  } catch {
    // Ignore storage quota or privacy-mode failures.
  }
}

export function applyResolvedTheme(theme: ResolvedTheme) {
  if (typeof document === 'undefined') return
  document.documentElement.dataset.theme = theme
  document.documentElement.style.colorScheme = theme
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (meta) meta.content = themeColors[theme]
}

export function useColorScheme() {
  const [scheme, setScheme] = useState<ColorScheme>(() => readColorScheme())
  const [osTheme, setOsTheme] = useState<ResolvedTheme>(() => systemTheme())

  const resolvedTheme = resolveColorScheme(scheme, osTheme)

  useEffect(() => {
    applyResolvedTheme(resolvedTheme)
  }, [resolvedTheme])

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (event: MediaQueryListEvent) => {
      setOsTheme(event.matches ? ColorScheme.Dark : ColorScheme.Light)
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const setTheme = useCallback((theme: ResolvedTheme) => {
    rememberColorScheme(theme)
    setScheme(theme)
    applyResolvedTheme(theme)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(resolvedTheme === ColorScheme.Dark ? ColorScheme.Light : ColorScheme.Dark)
  }, [resolvedTheme, setTheme])

  return { scheme, resolvedTheme, setTheme, toggleTheme }
}
