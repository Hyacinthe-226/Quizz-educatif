const PATHS = {
  brain: `
    <path d="M12 6.2a3.3 3.3 0 0 0-6.4 1.1 3.3 3.3 0 0 0-1.4 5.4 3.3 3.3 0 0 0 2.1 5.2 3.3 3.3 0 0 0 5.7 1.3V6.2Z"/>
    <path d="M12 6.2a3.3 3.3 0 0 1 6.4 1.1 3.3 3.3 0 0 1 1.4 5.4 3.3 3.3 0 0 1-2.1 5.2 3.3 3.3 0 0 1-5.7 1.3"/>
    <path d="M8.2 8.4c1.7.2 2.6 1.2 2.6 2.7m-5.2 1.4c1.8-.5 3 .3 3.4 1.8m-1 2.8c1.2-.8 2.5-.5 3.1.5m4.7-9.2c-1.7.2-2.6 1.2-2.6 2.7m5.2 1.4c-1.8-.5-3 .3-3.4 1.8m1 2.8c-1.2-.8-2.5-.5-3.1.5"/>
  `,
  target: `
    <circle cx="11" cy="13" r="8"/>
    <circle cx="11" cy="13" r="4"/>
    <path d="m21 3-8.6 8.6M16 3h5v5"/>
  `,
  zap: `<path d="m13 2-3 8h7l-6 12 1-9H5l8-11Z"/>`,
  device: `
    <rect x="5" y="2.5" width="14" height="19" rx="2.5"/>
    <path d="M10 18.5h4"/>
  `,
  sprout: `
    <path d="M12 21v-9"/>
    <path d="M12 12c0-5 3-8 9-8 0 5-3 8-9 8Zm0 3c0-4-2.5-6-8-6 0 4 2.5 6 8 6Z"/>
    <path d="M4 21h16"/>
  `,
  puzzle: `
    <path d="M9 3H5a2 2 0 0 0-2 2v4h2a2 2 0 1 1 0 4H3v4a2 2 0 0 0 2 2h4v-2a2 2 0 1 1 4 0v2h4a2 2 0 0 0 2-2v-4h-2a2 2 0 1 1 0-4h2V5a2 2 0 0 0-2-2h-4v2a2 2 0 1 1-4 0V3Z"/>
  `,
  rocket: `
    <path d="M4.5 16.5c-1.5 1.3-2 4-2 4s2.7-.5 4-2c.8-.8.8-2 0-2.8-.8-.8-2-.8-2.8 0Z"/>
    <path d="m12 15-3-3a22 22 0 0 1 2-3.8C14.1 4 19 3 21 3c0 2-.9 6.9-5.2 10a22 22 0 0 1-3.8 2Z"/>
    <path d="m9 12-4 .5L3 16l5 .5m4-1.5.5 5L16 18l.5-4"/>
    <circle cx="15.5" cy="8.5" r="1.5"/>
  `,
  spark: `<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/>`,
  medal: `
    <circle cx="12" cy="8" r="5"/>
    <path d="m8.2 12.2-1.4 9 5.2-2.8 5.2 2.8-1.4-9"/>
    <path d="m10.5 8 1 1 2-2"/>
  `,
  trophy: `
    <path d="M8 21h8m-4-4v4"/>
    <path d="M7 4h10v5a5 5 0 0 1-10 0V4Zm0 2H4v2a4 4 0 0 0 4 4m9-6h3v2a4 4 0 0 1-4 4"/>
  `,
  archive: `
    <rect x="3" y="4" width="18" height="5" rx="1"/>
    <path d="M5 9v10h14V9m-8 4h2"/>
  `
};

export function icon(name, extraClass = "") {
  const paths = PATHS[name];
  if (!paths) throw new Error(`Icône BrainUp inconnue : ${name}`);
  return `<svg class="icon icon-${name} ${extraClass}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;
}
