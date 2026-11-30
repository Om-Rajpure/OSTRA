// OSTRA TypeScript Design Tokens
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
}

export const AmberDarkColors: OstraThemeColors = {
  bgRoot: "#0B0B0D",
  bgSecondary: "#141416",
  bgSurface: "#141416",
  bgElevated: "#1E1E21",
  bgHover: "rgba(255, 255, 255, 0.06)",
  borderHairline: "rgba(255, 255, 255, 0.09)",
  borderSubtle: "rgba(255, 255, 255, 0.04)",
  textPrimary: "#F5F5F5",
  textSecondary: "#A1A1AA",
  textMuted: "#71717A",
  colorAmber: "#F5A623",
  colorAmberHover: "#FFC45C",
  colorAmberBg: "rgba(245, 166, 35, 0.12)",
  colorBullish: "#22C98B",
  colorBullishBg: "rgba(34, 201, 139, 0.12)",
  colorBearish: "#F05B68",
  colorBearishBg: "rgba(240, 91, 104, 0.12)",
  focusRing: "#F5A623",
  chartGrid: "rgba(255, 255, 255, 0.04)",
  chartCrosshair: "#71717A",
};

export const WarmLightColors: OstraThemeColors = {
  bgRoot: "#F5F6F8",
  bgSecondary: "#EEF0F3",
  bgSurface: "#FFFFFF",
  bgElevated: "#FFFFFF",
  bgHover: "rgba(0, 0, 0, 0.05)",
  borderHairline: "#E4E4E7",
  borderSubtle: "#F4F4F5",
  textPrimary: "#18181B",
  textSecondary: "#52525B",
  textMuted: "#71717A",
  colorAmber: "#F5A623",
  colorAmberHover: "#FFC45C",
  colorAmberBg: "rgba(245, 166, 35, 0.12)",
  colorBullish: "#22C98B",
  colorBullishBg: "rgba(34, 201, 139, 0.10)",
  colorBearish: "#F05B68",
  colorBearishBg: "rgba(240, 91, 104, 0.10)",
  focusRing: "#F5A623",
  chartGrid: "rgba(0, 0, 0, 0.04)",
  chartCrosshair: "#71717A",
};

export const OstraDimensions = {
  headerHeight: 44,
  subtoolbarHeight: 42,
  leftToolbarWidth: 48,
  rightPanelWidth: 320,
  bottomCockpitCollapsed: 36,
  bottomCockpitExpanded: 220,
};
