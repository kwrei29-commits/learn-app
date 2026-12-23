// Hand-drawn inline icon set for LearnHub. One 24px grid, 1.9px rounded
// strokes so glyphs sit comfortably next to Plus Jakarta Sans, and
// currentColor so every icon follows the light/dark theme without images.
const ICONS = {
  // Subjects
  math: (
    <>
      <path d="M5 19.5h14V5.5L5 19.5Z" />
      <path d="M8.5 16v-3h3" />
    </>
  ),
  english: (
    <>
      <path d="M4 6.2A2.2 2.2 0 0 1 6.2 4h11.6A2.2 2.2 0 0 1 20 6.2v7.6a2.2 2.2 0 0 1-2.2 2.2H10l-4.6 3.6v-3.6H6.2A2.2 2.2 0 0 1 4 13.8Z" />
      <path d="M8.5 9h7M8.5 12h4.5" />
    </>
  ),
  coding: (
    <>
      <rect x="3" y="4" width="18" height="12.5" rx="2" />
      <path d="m10 8-2.5 2.2L10 12.5M14 8l2.5 2.2L14 12.5M8.5 20h7M12 16.5V20" />
    </>
  ),
  flask: (
    <>
      <path d="M9 3h6M10 3v5.6L4.8 18a2 2 0 0 0 1.7 3h11a2 2 0 0 0 1.7-3L14 8.6V3" />
      <path d="M7 15h10" />
    </>
  ),
  telescope: (
    <>
      <path d="m4 14 3.5-2M14 6.5l3 5M6.5 12.5l9-4.8 2.3 4-9 4.8Z" />
      <path d="M12 15.5 6 21M13.5 15.8 20 21M11.5 16v5" />
    </>
  ),

  // Modules
  x: <path d="m6.5 6.5 11 11M17.5 6.5l-11 11" />,
  divide: (
    <>
      <path d="M5 12h14" />
      <circle cx="12" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="12" cy="17.5" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  fraction: (
    <>
      <path d="M12 3a9 9 0 1 0 9 9h-9Z" />
      <path d="M12 3v9h9" />
    </>
  ),
  variable: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <path d="m9 9 6 6M15 9l-6 6" />
    </>
  ),
  card: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2.5" />
      <path d="M8 8h8M8 12h5" />
    </>
  ),
  pencil: (
    <>
      <path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17Z" />
      <path d="m13.5 7.5 3 3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v17H6.5A2.5 2.5 0 0 1 4 17.5Z" />
      <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v17h4.5a2.5 2.5 0 0 0 2.5-2.5Z" />
    </>
  ),
  headphones: (
    <>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="3" y="14" width="4" height="6" rx="1.6" />
      <rect x="17" y="14" width="4" height="6" rx="1.6" />
    </>
  ),
  monitor: (
    <>
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8.5 21h7M12 17v4" />
    </>
  ),
  network: (
    <>
      <circle cx="12" cy="5" r="2.2" />
      <circle cx="5" cy="19" r="2.2" />
      <circle cx="19" cy="19" r="2.2" />
      <path d="M12 7.2v4.3M12 11.5 6.5 17M12 11.5 17.5 17" />
    </>
  ),
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15" />,
  browser: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
    </>
  ),
  flow: (
    <>
      <rect x="9" y="3" width="6" height="4.5" rx="1.2" />
      <rect x="2.5" y="16.5" width="6" height="4.5" rx="1.2" />
      <rect x="15.5" y="16.5" width="6" height="4.5" rx="1.2" />
      <path d="M12 7.5v4M5.5 16.5V13a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v3.5" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
      <path d="M4.5 5.5v6.5c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V5.5" />
      <path d="M4.5 12v6.5c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V12" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19c0-8.5 5.5-14 14-14 0 9-5.5 14.5-14 14Z" />
      <path d="M5 19c4-4.5 8-7.5 12-9.5" />
    </>
  ),
  atom: (
    <>
      <circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
    </>
  ),
  molecule: (
    <>
      <path d="M12 3.5 5.5 7.3v7.4L12 18.5l6.5-3.8V7.3Z" />
      <circle cx="12" cy="11" r="2" />
      <path d="M12 3.5V8M6.5 15.5 10 13.3M17.5 15.5 14 13.3" />
    </>
  ),
  orbit: (
    <>
      <circle cx="12" cy="12" r="4.5" />
      <path d="M4.6 15.6c1.8 2 6.7 2.3 11 .5 4.3-1.7 6.8-4.8 5.8-6.8-.8-1.5-3.4-1.6-6.4-.6" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  heart: (
    <path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z" />
  ),
  bolt: <path d="M13 2.5 5 13.5h5.5L10 21.5l8-11h-5.5Z" />,
  compass: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15.5 8.5-1.8 5.2-5.2 1.8 1.8-5.2Z" />
    </>
  ),
  chip: (
    <>
      <rect x="6.5" y="6.5" width="11" height="11" rx="2" />
      <path d="M9.5 3v3.5M14.5 3v3.5M9.5 17.5V21M14.5 17.5V21M3 9.5h3.5M3 14.5h3.5M17.5 9.5H21M17.5 14.5H21" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.5 3.6 5.3 3.6 8.5S14.4 18 12 20.5C9.6 18 8.4 15.2 8.4 12S9.6 6 12 3.5Z" />
    </>
  ),
  bulb: (
    <>
      <path d="M9 18h6M10 21h4" />
      <path d="M8.2 14.7A6.5 6.5 0 1 1 15.8 14.7c-.8.6-1.3 1.4-1.3 2.3h-5c0-.9-.5-1.7-1.3-2.3Z" />
    </>
  ),

  // Interface
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  calendarCheck: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <path d="m9 14.5 2 2 4-4" />
    </>
  ),
  trophy: (
    <>
      <path d="M7 4h10v5a5 5 0 0 1-10 0Z" />
      <path d="M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5A3.5 3.5 0 0 1 16.5 11M12 14v4M8 21h8M9.5 18h5" />
    </>
  ),
  medal: (
    <>
      <circle cx="12" cy="14.5" r="5.5" />
      <path d="m8.5 3 2.4 5M15.5 3l-2.4 5M12 12v5" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="9" r="5.5" />
      <path d="m8.5 13.5-2 7 5.5-2.5 5.5 2.5-2-7" />
    </>
  ),
  swords: (
    <>
      <path d="M14.5 4.5 20 3l-1.5 5.5L9 18l-3-3 8.5-10.5Z" />
      <path d="m6 15-2.5 2.5M9 18l-2 2.5M9.5 4.5 4 3l1.5 5.5L15 18l3-3L9.5 4.5Z" />
      <path d="m18 15 2.5 2.5M15 18l2 2.5" />
    </>
  ),
  home: (
    <path d="m3.5 11 8.5-7.5L20.5 11M5.5 9.5V20h13V9.5M9.5 20v-5.5h5V20" />
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20.5c0-4 3.4-6.5 7.5-6.5s7.5 2.5 7.5 6.5" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20V4M4 20h16" />
      <path d="M8 16v-4M12 16V8M16 16v-6" />
    </>
  ),
  logout: (
    <>
      <path d="M10 4H6.5A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20H10" />
      <path d="M9.5 12H21M17 8l4 4-4 4" />
    </>
  ),
  login: (
    <>
      <path d="M14 4h3.5A2.5 2.5 0 0 1 20 6.5v11a2.5 2.5 0 0 1-2.5 2.5H14" />
      <path d="M10 8l4 4-4 4M14 12H3" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
    </>
  ),
  moon: <path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a7 7 0 0 0 10.7 10.7Z" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  check: <path d="m4.5 12.5 5 5 10-11" />,
  checkCircle: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8 12.3 2.8 2.8L16.2 9" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2 1-1.2 1.9" />
      <path d="M12 16.7h.01" />
    </>
  ),
  chevronLeft: <path d="m14.5 5-7 7 7 7" />,
  arrowLeft: <path d="M20 12H5M10 7l-5 5 5 5" />,
  arrowRight: <path d="M4 12h15M14 7l5 5-5 5" />,
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    </>
  ),
  volume: (
    <>
      <path d="M4 9.5v5h3l4 4v-13l-4 4H4Z" />
      <path d="M15 9.5a3.5 3.5 0 0 1 0 5M17.8 7a7 7 0 0 1 0 10" />
    </>
  ),
  volumeX: (
    <>
      <path d="M4 9.5v5h3l4 4v-13l-4 4H4Z" />
      <path d="m16 9 5 5M21 9l-5 5" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  flame: (
    <path d="M12 21c-3.6 0-6.5-2.8-6.5-6.4 0-2 .9-3.7 2.3-5 .3 1.4 1.1 2.3 2.2 2.7C9.8 9 11.5 5.8 14 3c.3 3 2.3 4.7 3.5 6.8.7 1.2 1 2.6 1 4 0 3.9-2.9 7.2-6.5 7.2Z" />
  ),
  star: (
    <path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8Z" />
  ),
  crown: (
    <>
      <path d="m3.5 8 4.5 4 4-6.5 4 6.5 4.5-4-1.8 10H5.3Z" />
      <path d="M6 21h12" />
    </>
  ),
  gem: (
    <>
      <path d="M7 4h10l3.5 5.5L12 21 3.5 9.5Z" />
      <path d="M3.5 9.5h17M9.5 4 8 9.5 12 21l4-11.5L14.5 4" />
    </>
  ),
  grid: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
      <path d="M3.5 9.5h17M3.5 15h17M9.5 3.5v17M15 3.5v17" />
    </>
  ),
  gamepad: (
    <>
      <path d="M7.5 8h9a4.5 4.5 0 0 1 4.4 5.4l-.8 4a2.3 2.3 0 0 1-4 1l-1.7-2H9.6l-1.7 2a2.3 2.3 0 0 1-4-1l-.8-4A4.5 4.5 0 0 1 7.5 8Z" />
      <path d="M8 10.5v4M6 12.5h4M15 11.5h.01M17.5 13.5h.01" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
      <path d="M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.4c2 .8 3.5 2.8 3.5 5.6" />
    </>
  ),
  timer: (
    <>
      <circle cx="12" cy="13.5" r="7.5" />
      <path d="M12 9.5v4l2.5 1.8M9.5 2.5h5M12 2.5V6" />
    </>
  ),
  gift: (
    <>
      <rect x="3.5" y="8" width="17" height="4.5" rx="1.2" />
      <path d="M5 12.5V20h14v-7.5M12 8v12" />
      <path d="M12 8C10.5 5 5.5 5 6.5 8M12 8c1.5-3 6.5-3 5.5 0" />
    </>
  ),
  clipboard: (
    <>
      <rect x="5" y="4.5" width="14" height="16.5" rx="2.5" />
      <path d="M9 4.5V3.5h6v1M9 10h6M9 14h4" />
    </>
  ),
  flag: <path d="M5 21V4M5 4.5c4-2.5 6.5 2 11 0v9c-4.5 2-7-2.5-11 0" />,
  cap: (
    <>
      <path d="m2.5 9 9.5-4.5L21.5 9 12 13.5Z" />
      <path d="M6.5 11v4.5c2.8 2.8 8.2 2.8 11 0V11M21 9v5" />
    </>
  ),
  shield: (
    <path d="M12 3 4.5 6v5.5c0 4.4 3 8 7.5 9.5 4.5-1.5 7.5-5.1 7.5-9.5V6Z" />
  ),
  sunrise: (
    <>
      <path d="M2.5 19h19M5.5 15.5a6.5 6.5 0 0 1 13 0M12 6.5V3M5 9l1.8 1.8M19 9l-1.8 1.8M9 19v-2M15 19v-2" />
    </>
  ),
  play: <path d="M7 4.5v15l12-7.5Z" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="m15.5 15.5 4.5 4.5" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.8v2.3M12 18.9v2.3M2.8 12h2.3M18.9 12h2.3M5.5 5.5l1.6 1.6M16.9 16.9l1.6 1.6M18.5 5.5l-1.6 1.6M7.1 16.9l-1.6 1.6" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  eyeOff: (
    <>
      <path d="M4 4l16 16M9.9 5.8A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-3 3.8M6.3 7.8A16.6 16.6 0 0 0 2.5 12S6 18.5 12 18.5a9.3 9.3 0 0 0 3.8-.8" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </>
  ),
  sparkle: (
    <>
      <path d="M11 3.5l1.9 5.1 5.1 1.9-5.1 1.9L11 17.5l-1.9-5.1L4 10.5l5.1-1.9Z" />
      <path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.3l1.3-1.8h5.8L16.2 6h1.3A2.5 2.5 0 0 1 20 8.5v8.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17Z" />
      <circle cx="12" cy="12.5" r="3.2" />
    </>
  ),
  image: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <circle cx="8.5" cy="9.5" r="1.4" />
      <path d="m4.5 17 4.6-4.6 3.2 3.2 2.3-2.3 4.9 4.7" />
    </>
  ),
  warning: (
    <>
      <path d="M12 3.8 2.8 19.5h18.4Z" />
      <path d="M12 9.5v4.5M12 17h.01" />
    </>
  ),
  idCard: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <circle cx="8.5" cy="11" r="2" />
      <path d="M5.8 16c.6-1.4 1.6-2 2.7-2s2.1.6 2.7 2M14 10h4M14 13.5h3" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 11a8 8 0 0 0-14.3-4.9L4 8" />
      <path d="M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16" />
      <path d="M20 20v-4h-4" />
    </>
  ),
  inbox: (
    <>
      <path d="M3.5 13.5 6 5.5h12l2.5 8v5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5Z" />
      <path d="M3.5 13.5H9l1 2.5h4l1-2.5h5.5" />
    </>
  ),
  rocket: (
    <>
      <path d="M12.5 3.5c3.5.4 6 2.9 6.5 6.5.3 2.3-.8 4.6-2.5 5.8l-4.2 1.5-4.6-4.6 1.5-4.2c1.2-1.7 3.3-2.8 5.5-2.5" />
      <circle cx="14.5" cy="8.5" r="1.6" />
      <path d="M7.8 13.2 4.5 14l1.8-3.4M10.8 16.2 10 19.5l3.4-1.8M6.5 16.5l1 1" />
    </>
  ),
  owl: (
    <>
      <path d="M5 10.5 3 6l4.4 2.2M19 10.5 21 6l-4.4 2.2" />
      <path d="M12 5c-4 0-7 3-7 7.5S8 20.5 12 20.5s7-3.5 7-8S16 5 12 5Z" />
      <circle cx="9.2" cy="11.5" r="1.7" />
      <circle cx="14.8" cy="11.5" r="1.7" />
      <path d="m11 14.5 1 1.4 1-1.4" />
    </>
  ),
  shuffle: (
    <>
      <path d="M3.5 7h3.2c4 0 6.2 10 10.3 10h3.5M3.5 17h3.2c1.4 0 2.6-1.1 3.7-2.6M14 9.6c1-1.4 2-2.6 3-2.6h3.5" />
      <path d="m17.5 4 3 3-3 3M17.5 14l3 3-3 3" />
    </>
  ),
};

const CATEGORY_ICONS = {
  matematika: 'math',
  'bahasa-inggris': 'english',
  informatika: 'coding',
  ipa: 'flask',
  sains: 'telescope',
  mixed: 'sparkle',
};

const MODULE_ICONS = {
  multiplication: 'x',
  division: 'divide',
  addition: 'plus',
  subtraction: 'minus',
  fractions: 'fraction',
  algebra: 'variable',
  vocabulary: 'card',
  grammar: 'pencil',
  tenses: 'clock',
  reading: 'book',
  listening: 'headphones',
  'computer-basics': 'monitor',
  networking: 'network',
  programming: 'code',
  'web-basics': 'browser',
  algorithms: 'flow',
  database: 'database',
  biology: 'leaf',
  physics: 'atom',
  chemistry: 'molecule',
  'solar-system': 'orbit',
  ecosystem: 'leaf',
  'human-body': 'heart',
  'energy-force': 'bolt',
  experiments: 'flask',
  discoveries: 'compass',
  technology: 'chip',
  astronomy: 'telescope',
  environment: 'globe',
  'science-facts': 'bulb',
};

const ACHIEVEMENT_ICONS = {
  first_steps: 'flag',
  getting_started: 'play',
  dedicated_learner: 'book',
  master_scholar: 'cap',
  sharp_mind: 'target',
  perfectionist: 'checkCircle',
  streak_3: 'flame',
  streak_10: 'flame',
  streak_25: 'flame',
  streak_50: 'crown',
  level_5: 'star',
  level_10: 'star',
  level_25: 'star',
  level_50: 'crown',
  level_100: 'crown',
  game_first_win: 'gamepad',
  game_master: 'gamepad',
  game_perfect_all: 'gem',
  table_explorer: 'grid',
  table_master: 'grid',
  quiz_ace: 'checkCircle',
  daily_streak_7: 'calendarCheck',
  daily_streak_30: 'calendarCheck',
  daily_streak_100: 'calendarCheck',
  early_bird: 'sunrise',
  night_owl: 'moon',
  multiplication_master: 'x',
  speed_demon: 'bolt',
  weekend_warrior: 'shield',
};

const CHALLENGE_ICONS = {
  practice: 'pencil',
  accuracy: 'target',
  streak: 'flame',
  game: 'gamepad',
  vocab: 'card',
  table: 'grid',
};

export const categoryIcon = (id) => CATEGORY_ICONS[id] || 'book';
export const moduleIcon = (id) => MODULE_ICONS[id] || 'book';
export const achievementIcon = (id) => ACHIEVEMENT_ICONS[id] || 'medal';
export const challengeIcon = (type) => CHALLENGE_ICONS[type] || 'clipboard';

export const Icon = ({ name, size = 20, strokeWidth = 1.9, className = '', ...rest }) => {
  const content = ICONS[name] || ICONS.book;
  return (
    <svg
      className={`icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {content}
    </svg>
  );
};

export default Icon;
