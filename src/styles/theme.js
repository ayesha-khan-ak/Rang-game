export const COLORS = {
  background: '#0f0f1e',
  tableGreen: '#1a1a3a',
  tableFelt: '#252547',
  gold: '#00d4aa',
  goldLight: '#33e8c0',
  goldDark: '#00a88a',
  cardWhite: '#faf9f7',
  cardShadow: '#00000066',
  textWhite: '#e8e6f0',
  textGold: '#00d4aa',
  textMuted: '#8888aa',
  teamA: '#5b9cf5',
  teamALight: '#7cb4ff',
  teamB: '#f57a5b',
  teamBLight: '#ff9a7c',
  danger: '#f04858',
  success: '#00d4aa',
  overlay: '#000000cc',
  darkPanel: '#141428',
  panelBorder: '#2a2a50',
  buttonPrimary: '#00d4aa',
  buttonSecondary: '#2a2a50',
  suitRed: '#e04040',
  suitBlack: '#1a1a2e',
  highlight: '#00ffc8',
  activeGlow: '#00d4aa44',
  disabled: '#555566',
};

export const FONTS = {
  heading: { fontSize: 28, fontWeight: '700', color: COLORS.textGold },
  subheading: { fontSize: 20, fontWeight: '600', color: COLORS.textWhite },
  body: { fontSize: 16, fontWeight: '400', color: COLORS.textWhite },
  small: { fontSize: 13, fontWeight: '400', color: COLORS.textMuted },
  cardRank: { fontSize: 14, fontWeight: '700' },
  cardRankLarge: { fontSize: 18, fontWeight: '700' },
  button: { fontSize: 16, fontWeight: '600', color: COLORS.darkPanel },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const CARD_DIMENSIONS = {
  width: 50,
  height: 72,
  borderRadius: 6,
  miniWidth: 36,
  miniHeight: 52,
};

export const SHADOWS = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  panel: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
};
