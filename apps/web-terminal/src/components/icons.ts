/**
 * OSTRA Centralized SVG Iconography & Instrument Asset Library
 * High-precision financial iconography with consistent stroke width (1.75px),
 * clean vector geometry, zero external dependencies, and ZERO emojis.
 */

export const Icons = {
  // Brandmark
  brandmark: (size = 24, strokeColor = 'var(--color-amber)', bullColor = 'var(--color-bullish)') => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" class="ostra-svg-icon" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2.5L20.5 7.4V16.6L12 21.5L3.5 16.6V7.4L12 2.5Z" stroke="${strokeColor}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M8 14L11 10.5L13.5 12.5L16.5 8.5" stroke="${bullColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,

  // Search & Navigation
  search: (size = 16) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
  `,
  bell: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
    </svg>
  `,
  settings: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <circle cx="12" cy="12" r="3"></circle>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
    </svg>
  `,
  user: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  `,
  chevronDown: (size = 14) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  `,
  star: (size = 15, filled = false) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${filled ? 'var(--color-amber)' : 'none'}" stroke="${filled ? 'var(--color-amber)' : 'currentColor'}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
    </svg>
  `,
  close: (size = 16) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  `,

  // Chart Style Icons
  candlestick: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <rect x="5" y="7" width="5" height="10" rx="1" fill="currentColor" fill-opacity="0.25"></rect>
      <line x1="7.5" y1="3" x2="7.5" y2="7"></line>
      <line x1="7.5" y1="17" x2="7.5" y2="21"></line>
      <rect x="14" y="5" width="5" height="12" rx="1" fill="currentColor" fill-opacity="0.25"></rect>
      <line x1="16.5" y1="2" x2="16.5" y2="5"></line>
      <line x1="16.5" y1="17" x2="16.5" y2="22"></line>
    </svg>
  `,
  line: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <polyline points="3 17 9 11 13 15 21 7"></polyline>
    </svg>
  `,
  area: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <path d="M3 18L9 12L14 16L21 8V20H3V18Z" fill="currentColor" fill-opacity="0.2"></path>
      <polyline points="3 18 9 12 14 16 21 8"></polyline>
    </svg>
  `,
  bars: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <line x1="7" y1="3" x2="7" y2="21"></line>
      <line x1="4" y1="8" x2="7" y2="8"></line>
      <line x1="7" y1="15" x2="10" y2="15"></line>
      <line x1="17" y1="3" x2="17" y2="21"></line>
      <line x1="14" y1="14" x2="17" y2="14"></line>
      <line x1="17" y1="9" x2="20" y2="9"></line>
    </svg>
  `,

  // Toolbar Actions
  indicators: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <path d="M4 19L8 5"></path>
      <path d="M11 8C13 5 16 5 18 8"></path>
      <path d="M12 15C14 12 17 12 19 15"></path>
      <line x1="3" y1="12" x2="9" y2="12"></line>
    </svg>
  `,
  grid: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <rect x="3" y="3" width="8" height="8" rx="1"></rect>
      <rect x="13" y="3" width="8" height="8" rx="1"></rect>
      <rect x="3" y="13" width="8" height="8" rx="1"></rect>
      <rect x="13" y="13" width="8" height="8" rx="1"></rect>
    </svg>
  `,
  undo: (size = 17) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <path d="M3 7v6h6"></path>
      <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"></path>
    </svg>
  `,
  redo: (size = 17) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <path d="M21 7v6h-6"></path>
      <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13"></path>
    </svg>
  `,
  fullscreen: (size = 17) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
    </svg>
  `,
  camera: (size = 17) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
      <circle cx="12" cy="13" r="4"></circle>
    </svg>
  `,
  sun: (size = 16) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <circle cx="12" cy="12" r="5"></circle>
      <line x1="12" y1="1" x2="12" y2="3"></line>
      <line x1="12" y1="21" x2="12" y2="23"></line>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
      <line x1="1" y1="12" x2="3" y2="12"></line>
      <line x1="21" y1="12" x2="23" y2="12"></line>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </svg>
  `,
  moon: (size = 16) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </svg>
  `,
  paperTrade: (size = 16) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <rect x="2" y="6" width="20" height="12" rx="2"></rect>
      <circle cx="8" cy="12" r="2"></circle>
      <path d="M14 10h4"></path>
      <path d="M16 14h2"></path>
    </svg>
  `,

  // Left Drawing Tools
  cursor: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <path d="M3 3l7 18 3-7 7-3L3 3z"></path>
    </svg>
  `,
  crosshair: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <circle cx="12" cy="12" r="8"></circle>
      <line x1="12" y1="2" x2="12" y2="6"></line>
      <line x1="12" y1="18" x2="12" y2="22"></line>
      <line x1="2" y1="12" x2="6" y2="12"></line>
      <line x1="18" y1="12" x2="22" y2="12"></line>
    </svg>
  `,
  trendline: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <circle cx="4" cy="19" r="2" fill="currentColor"></circle>
      <circle cx="20" cy="5" r="2" fill="currentColor"></circle>
      <line x1="5.5" y1="17.5" x2="18.5" y2="6.5"></line>
    </svg>
  `,
  horizontalLine: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <line x1="2" y1="12" x2="22" y2="12"></line>
      <circle cx="12" cy="12" r="2" fill="currentColor"></circle>
    </svg>
  `,
  verticalLine: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <line x1="12" y1="2" x2="12" y2="22"></line>
      <circle cx="12" cy="12" r="2" fill="currentColor"></circle>
    </svg>
  `,
  ray: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <circle cx="4" cy="19" r="2" fill="currentColor"></circle>
      <line x1="5.5" y1="17.5" x2="21" y2="3"></line>
      <polyline points="15 3 21 3 21 9"></polyline>
    </svg>
  `,
  parallelChannel: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <line x1="3" y1="14" x2="17" y2="4"></line>
      <line x1="7" y1="20" x2="21" y2="10"></line>
      <line x1="3" y1="14" x2="7" y2="20" stroke-dasharray="2 2"></line>
    </svg>
  `,
  rectangle: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <rect x="3" y="6" width="18" height="12" rx="1.5" fill="currentColor" fill-opacity="0.12"></rect>
    </svg>
  `,
  fibonacci: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <line x1="3" y1="4" x2="21" y2="4"></line>
      <line x1="3" y1="9" x2="21" y2="9" stroke-dasharray="2 2"></line>
      <line x1="3" y1="15" x2="21" y2="15" stroke-dasharray="2 2"></line>
      <line x1="3" y1="20" x2="21" y2="20"></line>
    </svg>
  `,
  text: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <polyline points="4 7 4 4 20 4 20 7"></polyline>
      <line x1="12" y1="4" x2="12" y2="20"></line>
      <line x1="9" y1="20" x2="15" y2="20"></line>
    </svg>
  `,
  ruler: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <path d="M21.3 8.7L8.7 21.3a2.12 2.12 0 0 1-3 0l-3-3a2.12 2.12 0 0 1 0-3L15.3 2.7a2.12 2.12 0 0 1 3 0l3 3a2.12 2.12 0 0 1 0 3z"></path>
      <line x1="9.5" y1="8.5" x2="12.5" y2="11.5"></line>
      <line x1="6.5" y1="11.5" x2="8.5" y2="13.5"></line>
      <line x1="12.5" y1="5.5" x2="15.5" y2="8.5"></line>
    </svg>
  `,
  magnet: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <path d="M4 11V7a8 8 0 0 1 16 0v4"></path>
      <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
      <rect x="4" y="11" width="4" height="6"></rect>
      <rect x="16" y="11" width="4" height="6"></rect>
    </svg>
  `,
  lock: (size = 17) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    </svg>
  `,
  eye: (size = 17) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
  `,
  trash: (size = 17) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
      <line x1="10" y1="11" x2="10" y2="17"></line>
      <line x1="14" y1="11" x2="14" y2="17"></line>
    </svg>
  `,

  // Utility Controls
  plus: (size = 14) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  `,
  moreHorizontal: (size = 16) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <circle cx="12" cy="12" r="1.5"></circle>
      <circle cx="19" cy="12" r="1.5"></circle>
      <circle cx="5" cy="12" r="1.5"></circle>
    </svg>
  `,
  wallet: (size = 14) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"></path>
      <path d="M16 3H4a2 2 0 0 0-2 2v2"></path>
      <circle cx="18" cy="14" r="1.5"></circle>
    </svg>
  `,
  dockToggle: (size = 16) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="ostra-svg-icon">
      <line x1="4" y1="6" x2="20" y2="6"></line>
      <line x1="4" y1="12" x2="20" y2="12"></line>
      <line x1="4" y1="18" x2="20" y2="18"></line>
    </svg>
  `,
};

/**
 * High-definition vector badges for multi-market financial instruments
 */
export const InstrumentBadges: Record<string, (size?: number) => string> = {
  // Bitcoin (BTC)
  BTC: (size = 22) => `
    <svg width="${size}" height="${size}" viewBox="0 0 32 32" class="ostra-instrument-badge" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="16" fill="#F7931A"/>
      <path d="M22.5 13.5C22.8 11.5 21.4 10.3 19.3 9.6L19.9 7.2L18.4 6.8L17.8 9.2C17.4 9.1 17 9 16.6 8.9L17.2 6.5L15.7 6.1L15.1 8.5C14.8 8.4 14.4 8.3 14.1 8.2L14.1 8.2L12 7.7L11.6 9.4C11.6 9.4 12.7 9.7 12.7 9.7C13.3 9.8 13.4 10.2 13.4 10.4L12.5 14C12.5 14 12.6 14 12.6 14C12.5 14 12.4 14 12.3 14L11 19.2C10.9 19.4 10.7 19.7 10.2 19.6C10.2 19.6 9.1 19.3 9.1 19.3L8.3 21.2L10.3 21.7C10.7 21.8 11.1 21.9 11.5 22L10.9 24.5L12.4 24.9L13 22.4C13.4 22.5 13.8 22.6 14.2 22.7L13.6 25.2L15.1 25.6L15.7 23.1C18.2 23.6 20.2 23.4 21.2 21.1C22 19.3 21.4 18.2 20 17.5C21 17.3 21.8 16.4 22.1 15C22.4 13.5 22.5 13.5 22.5 13.5ZM18.5 18.9C18.1 20.8 14.8 19.8 13.8 19.6L14.7 16C15.7 16.2 19 16.9 18.5 18.9ZM18.9 13.2C18.5 15 15.6 14.2 14.7 14L15.5 10.7C16.4 10.9 19.3 11.4 18.9 13.2Z" fill="#FFFFFF"/>
    </svg>
  `,

  // Ethereum (ETH)
  ETH: (size = 22) => `
    <svg width="${size}" height="${size}" viewBox="0 0 32 32" class="ostra-instrument-badge" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="16" fill="#627EEA"/>
      <path d="M16 4L9 15.6L16 19.8L23 15.6L16 4Z" fill="#FFFFFF" fill-opacity="0.8"/>
      <path d="M16 4V19.8L23 15.6L16 4Z" fill="#FFFFFF"/>
      <path d="M16 21.2L9 17L16 27L23 17L16 21.2Z" fill="#FFFFFF" fill-opacity="0.8"/>
      <path d="M16 21.2V27L23 17L16 21.2Z" fill="#FFFFFF"/>
      <path d="M16 19.8L9 15.6L16 12.5L23 15.6L16 19.8Z" fill="#FFFFFF" fill-opacity="0.4"/>
    </svg>
  `,

  // Bybit (BYBIT)
  BYBIT: (size = 22) => `
    <svg width="${size}" height="${size}" viewBox="0 0 32 32" class="ostra-instrument-badge" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="16" fill="#17181E"/>
      <path d="M8 10H14C16.2 10 18 11.8 18 14C18 16.2 16.2 18 14 18H8V10Z" fill="#F7A600"/>
      <path d="M15 16H21C22.7 16 24 17.3 24 19C24 20.7 22.7 22 21 22H15V16Z" fill="#FFFFFF"/>
    </svg>
  `,

  // Gold Spot (XAUUSD)
  XAUUSD: (size = 22) => `
    <svg width="${size}" height="${size}" viewBox="0 0 32 32" class="ostra-instrument-badge" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="16" fill="#D97706"/>
      <path d="M9 19L12 9H20L23 19H9Z" fill="#FDE047"/>
      <path d="M12 9L16 14L20 9" stroke="#CA8A04" stroke-width="1.2"/>
      <path d="M16 14V19" stroke="#CA8A04" stroke-width="1.2"/>
      <text x="16" y="25" text-anchor="middle" font-size="6" font-weight="bold" fill="#FFFFFF" font-family="Rajdhani, sans-serif">GOLD</text>
    </svg>
  `,

  // Forex EUR/USD
  EURUSD: (size = 22) => `
    <svg width="${size}" height="${size}" viewBox="0 0 32 32" class="ostra-instrument-badge" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="16" fill="#2563EB"/>
      <text x="11" y="20" font-size="12" font-weight="bold" fill="#FFFFFF" font-family="Inter, sans-serif">€</text>
      <text x="18" y="20" font-size="12" font-weight="bold" fill="#93C5FD" font-family="Inter, sans-serif">$</text>
    </svg>
  `,

  // Reliance NSE
  RELIANCE: (size = 22) => `
    <svg width="${size}" height="${size}" viewBox="0 0 32 32" class="ostra-instrument-badge" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="16" fill="#047857"/>
      <circle cx="16" cy="16" r="11" fill="#FFFFFF"/>
      <circle cx="16" cy="16" r="8" fill="#DC2626"/>
      <circle cx="16" cy="16" r="4" fill="#1D4ED8"/>
    </svg>
  `,

  // NIFTY 50
  NIFTY50: (size = 22) => `
    <svg width="${size}" height="${size}" viewBox="0 0 32 32" class="ostra-instrument-badge" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="16" fill="#1E293B"/>
      <rect x="7" y="10" width="18" height="12" rx="2" fill="#F5A623"/>
      <text x="16" y="19" text-anchor="middle" font-size="8" font-weight="bold" fill="#0B0B0D" font-family="Rajdhani, sans-serif">N50</text>
    </svg>
  `,

  // Apple (AAPL)
  AAPL: (size = 22) => `
    <svg width="${size}" height="${size}" viewBox="0 0 32 32" class="ostra-instrument-badge" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="16" fill="#334155"/>
      <path d="M19.6 15.7C19.6 13.8 20.8 12.8 20.9 12.8C20 11.5 18.6 11.3 18.1 11.2C16.9 11.1 15.8 11.9 15.2 11.9C14.6 11.9 13.6 11.2 12.7 11.2C11.4 11.2 10.2 12 9.5 13.2C8.2 15.5 9.1 18.8 10.4 20.6C11 21.5 11.7 22.4 12.7 22.4C13.6 22.4 14 21.8 15.1 21.8C16.2 21.8 16.5 22.4 17.5 22.4C18.5 22.4 19.2 21.5 19.8 20.6C20.5 19.6 20.8 18.6 20.9 18.5C20.8 18.5 19.6 18 19.6 15.7ZM17.1 9.9C17.6 9.3 18 8.4 17.9 7.5C17.1 7.5 16.2 8.1 15.6 8.7C15.2 9.3 14.8 10.2 14.9 11.1C15.8 11.2 16.6 10.6 17.1 9.9Z" fill="#FFFFFF"/>
    </svg>
  `,
};

/**
 * Helper to get the correct badge for any canonical symbol
 */
export function getInstrumentBadge(symbol: string, size = 22): string {
  const norm = symbol.toUpperCase().replace(/\s+/g, '');
  if (norm.includes('BTC')) return InstrumentBadges.BTC(size);
  if (norm.includes('ETH')) return InstrumentBadges.ETH(size);
  if (norm.includes('BYBIT')) return InstrumentBadges.BYBIT(size);
  if (norm.includes('XAU') || norm.includes('GOLD')) return InstrumentBadges.XAUUSD(size);
  if (norm.includes('EUR')) return InstrumentBadges.EURUSD(size);
  if (norm.includes('RELIANCE')) return InstrumentBadges.RELIANCE(size);
  if (norm.includes('NIFTY')) return InstrumentBadges.NIFTY50(size);
  if (norm.includes('AAPL')) return InstrumentBadges.AAPL(size);
  return InstrumentBadges.BTC(size);
}
