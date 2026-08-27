export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 6,
  md: 10,
  lg: 16,
  pill: 999,
} as const;

export const typography = {
  title: { fontSize: 22, fontWeight: '700' as const },
  subtitle: { fontSize: 17, fontWeight: '600' as const },
  body: { fontSize: 15, fontWeight: '400' as const },
  caption: { fontSize: 13, fontWeight: '400' as const },
  label: { fontSize: 12, fontWeight: '600' as const },
};

const lightPalette = {
  background: '#F7F7F5',
  surface: '#FFFFFF',
  surfaceAlt: '#EFEEE9',
  border: '#E2E0D8',
  text: '#1C1B17',
  textMuted: '#6B6A63',
  primary: '#2F6D3B',
  primaryText: '#FFFFFF',
  accent: '#B5732B',
  danger: '#B3261E',
  success: '#2E7D32',
  warning: '#B26A00',
  overlay: 'rgba(0,0,0,0.4)',
};

const darkPalette = {
  background: '#121309',
  surface: '#24261D',
  surfaceAlt: '#31331F',
  border: '#3A3B32',
  text: '#EDEDE6',
  textMuted: '#A5A499',
  primary: '#7FCB8F',
  primaryText: '#0D1F10',
  accent: '#E4A05C',
  danger: '#F2938C',
  success: '#7FCB8F',
  warning: '#E9B455',
  overlay: 'rgba(0,0,0,0.6)',
};

export type Palette = typeof lightPalette;

export const palettes: Record<'light' | 'dark', Palette> = {
  light: lightPalette,
  dark: darkPalette,
};

export type ThemeMode = 'light' | 'dark' | 'system';
