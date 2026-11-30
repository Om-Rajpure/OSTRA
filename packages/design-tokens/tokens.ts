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
  bgHover: "rgba(255, 255, 255, 0.05)",
  borderHairline: "#283447",
  borderSubtle: "rgba(40, 52, 71, 0.6)",
  textPrimary: "#F5F5F5",
  textSecondary: "#A1A1AA",
  textMuted: "#929AAA",
  colorAmber: "#F5A623",
  colorAmberHover: "#FFC45C",
  colorAmberBg: "rgba(245, 166, 35, 0.12)",
  colorBullish: "#22C98B",
  colorBullishBg: "rgba(34, 201, 139, 0.12)",
  colorBearish: "#F05B68",
  colorBearishBg: "rgba(240, 91, 104, 0.12)",
  focusRing: "#F5A623",
  chartGrid: "rgba(40, 52, 71, 0.45)",
  chartCrosshair: "#929AAA",
};

export const WarmLightColors: OstraThemeColors = {
  bgRoot: "#F5F6F8",
  bgSecondary: "#EEF0F3",
  bgSurface: "#FFFFFF",
  bgElevated: "#FFFFFF",
  bgHover: "rgba(0, 0, 0, 0.04)",
  borderHairline: "#E2E6EB",
  borderSubtle: "rgba(226, 230, 235, 0.8)",
  textPrimary: "#20242B",
  textSecondary: "#68717D",
  textMuted: "#929AA5",
  colorAmber: "#C47719",
  colorAmberHover: "#A96012",
  colorAmberBg: "rgba(196, 119, 25, 0.10)",
  colorBullish: "#16865C",
  colorBullishBg: "rgba(22, 134, 92, 0.10)",
  colorBearish: "#D94B50",
  colorBearishBg: "rgba(217, 75, 80, 0.10)",
  focusRing: "#D99A3D",
  chartGrid: "rgba(226, 230, 235, 0.75)",
  chartCrosshair: "#68717D",
};

export const OstraDimensions = {
  leftToolbarWidth: 46,
  rightRailWidth: 44,
  rightPanelWidth: 320,
  topToolbarHeight: 48,
  bottomCockpitCollapsed: 36,
  bottomCockpitExpanded: 220,
};
