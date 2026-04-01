/**
 * Queen's Garage — luxury automotive palette (light / dark)
 */
export const QueenPalette = {
  light: {
    background: '#F8F6F1',
    surface: '#FFFFFF',
    surfaceMuted: '#EFEBE4',
    text: '#1A1520',
    textSecondary: '#5C5666',
    accent: '#B8860B',
    accentMuted: '#D4AF37',
    border: '#E5DFD4',
    overlay: 'rgba(26, 21, 32, 0.55)',
    success: '#2D6A4F',
    cardShadow: 'rgba(26, 21, 32, 0.08)',
  },
  dark: {
    background: '#0E0C10',
    surface: '#1A1720',
    surfaceMuted: '#252030',
    text: '#F4F0E8',
    textSecondary: '#A39EAE',
    accent: '#E8C547',
    accentMuted: '#C9A227',
    border: '#2E2838',
    overlay: 'rgba(0, 0, 0, 0.65)',
    success: '#52B788',
    cardShadow: 'rgba(0, 0, 0, 0.4)',
  },
} as const;

export type QueenColorScheme = keyof typeof QueenPalette;

/** Union of light/dark token shapes */
export type QueenColors = (typeof QueenPalette)['light'] | (typeof QueenPalette)['dark'];
