/**
 * Storybook palette.
 * Spec swatches are kept as `brand`. Body text, muted text, and buttons use
 * the nearest shade that clears WCAG 2.2 AA (4.5:1) on both page and card
 * backgrounds. Gold stays a fill; labels on gold use `onGold`.
 */
export const brand = {
  light: {
    bg: '#FFFFFF',
    surface: '#F7F5F0',
    text: '#1E2230',
    muted: '#6B7080',
    accent: '#5B6CFF',
    gold: '#C9A227',
  },
  dark: {
    bg: '#0F1220',
    surface: '#181C2E',
    text: '#ECEAF4',
    muted: '#A3A8BD',
    accent: '#8C9BFF',
    gold: '#E3C766',
  },
  sepia: {
    bg: '#F4ECD8',
    surface: '#EADFC6',
    text: '#3B2F23',
    muted: '#7A6A55',
    accent: '#A0672E',
    gold: '#B8892A',
  },
} as const

export type ThemeName = 'light' | 'dark' | 'sepia'
export type ThemePreference = ThemeName | 'system'

export type ThemeColors = {
  bg: string
  surface: string
  text: string
  muted: string
  accent: string
  onAccent: string
  gold: string
  goldText: string
  onGold: string
  border: string
  danger: string
  highlight: {
    yellow: string
    green: string
    blue: string
    pink: string
  }
}

/** Light is a clean white page. Dark is a deep listening surface. Sepia is the vintage paper theme. */
export function themeFromQuery(value: string | null): ThemePreference | null {
  if (value === 'vintage') return 'sepia'
  if (value === 'light' || value === 'dark' || value === 'sepia' || value === 'system') return value
  return null
}

export const themes: Record<ThemeName, ThemeColors> = {
  light: {
    bg: '#FFFFFF',
    surface: '#F2F2F7',
    text: '#1D1D1F',
    muted: '#5C5C66',
    accent: '#0C6B52',
    onAccent: '#FFFFFF',
    gold: '#C4A15A',
    goldText: '#5C4810',
    onGold: '#1D1D1F',
    border: '#E5E5EA',
    danger: '#8C3A32',
    highlight: {
      yellow: '#E8C84A',
      green: '#3E8F55',
      blue: '#3A6FBF',
      pink: '#B45478',
    },
  },
  dark: {
    bg: '#121212',
    surface: '#1A1A1A',
    text: '#FFFFFF',
    muted: '#C8C8C8',
    accent: '#3DDC84',
    onAccent: '#06210F',
    gold: '#E3C77A',
    goldText: '#E3C77A',
    onGold: '#1A1408',
    border: '#2A2A2A',
    danger: '#F0B4AE',
    highlight: {
      yellow: '#E3C766',
      green: '#8FD0A4',
      blue: '#9EBEFF',
      pink: '#F0B4CE',
    },
  },
  sepia: {
    bg: '#F6EBD6',
    surface: '#EAD9BC',
    text: '#2B2118',
    muted: '#6A5344',
    accent: '#7A5420',
    onAccent: '#FFF8EE',
    gold: '#C4A15A',
    goldText: '#5E4510',
    onGold: '#1C140C',
    border: '#D4C2A4',
    danger: '#7A3B32',
    highlight: {
      yellow: '#8A6A12',
      green: '#2F6B40',
      blue: '#2E5C86',
      pink: '#8A4560',
    },
  },
}

export const bedtime = {
  bg: '#0B0D14',
  text: '#E9C99A',
  muted: '#C4A57A',
  surface: '#161926',
} as const

export const HIGHLIGHT_COLORS = ['yellow', 'green', 'blue', 'pink'] as const
export type HighlightColor = (typeof HIGHLIGHT_COLORS)[number]
