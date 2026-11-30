// OSTRA TypeScript Design Tokens — v2.1 Refined Palette
export interface OstraThemeColors {
  bgRoot: string;
  bgSecondary: string;
  bgSurface: string;
  bgElevated: string;
  bgHover: string;
  borderHairline: string;
  borderSubtle: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  colorAmber: string;
  colorAmberHover: string;
  colorAmberBg: string;
  colorBullish: string;
  colorBullishBg: string;
  colorBearish: string;
  colorBearishBg: string;
  focusRing: string;
  chartGrid: string;
  chartCrosshair: string;
  // Volume (softened)
  volUp: string;
  volDown: string;
}

export const AmberDarkColors: OstraThemeColors = {
  bgRoot:        '#0B0E13',
  bgSecondary:   '#11151B',
  bgSurface:     '#11151B',
  bgElevated:    '#171C24',
  bgHover:       'rgba(255, 255, 255, 0.04)',
  borderHairline:'#1F2630',
  borderSubtle:  '#1A2030',
  textPrimary:   '#E6E9EE',
  textSecondary: '#9AA4B2',
  textMuted:     '#667085',
  colorAmber:    '#F5A524',
  colorAmberHover:'#FFB84D',
  colorAmberBg:  'rgba(245, 165, 36, 0.10)',
  colorBullish:  '#2EBD85',
  colorBullishBg:'rgba(46, 189, 133, 0.10)',
  colorBearish:  '#F05B68',
  colorBearishBg:'rgba(240, 91, 104, 0.10)',
  focusRing:     '#F5A524',
  chartGrid:     'rgba(255, 255, 255, 0.035)',
  chartCrosshair:'rgba(150, 165, 185, 0.5)',
  volUp:         'rgba(46, 189, 133, 0.35)',
  volDown:       'rgba(240, 91, 104, 0.35)',
};

export const WarmLightColors: OstraThemeColors = {
  bgRoot:        '#F4F5F7',
  bgSecondary:   '#FFFFFF',
  bgSurface:     '#FFFFFF',
  bgElevated:    '#F0F1F3',
  bgHover:       'rgba(0, 0, 0, 0.04)',
  borderHairline:'#DDE1E7',
  borderSubtle:  '#E8EAED',
  textPrimary:   '#1A1D23',
  textSecondary: '#4A5568',
  textMuted:     '#8896A5',
  colorAmber:    '#D97706',
  colorAmberHover:'#F59E0B',
  colorAmberBg:  'rgba(217, 119, 6, 0.08)',
  colorBullish:  '#16A34A',
  colorBullishBg:'rgba(22, 163, 74, 0.08)',
  colorBearish:  '#DC2626',
  colorBearishBg:'rgba(220, 38, 38, 0.08)',
  focusRing:     '#D97706',
  chartGrid:     'rgba(0, 0, 0, 0.04)',
  chartCrosshair:'rgba(100, 115, 130, 0.5)',
  volUp:         'rgba(22, 163, 74, 0.28)',
  volDown:       'rgba(220, 38, 38, 0.28)',
};

export const OstraDimensions = {
  headerHeight: 48,
  toolbarHeight: 40,
  leftDockWidth: 44,
  rightPanelWidth: 300,
  cockpitCollapsed: 36,
  cockpitExpanded: 200,
};
