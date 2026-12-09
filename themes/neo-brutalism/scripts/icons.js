// themes/neo-brutalism/scripts/icons.js
// Hand-crafted Neo-Brutalist geometric SVG icon set (sharp miter corners, square caps, zero external icon libraries)

const ICONS = {
  home: `<path d="M3 11L12 3L21 11V21H14.5V14.5H9.5V21H3V11Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="miter"/><rect x="10.5" y="7.5" width="3" height="3" fill="currentColor"/>`,

  archive: `<rect x="3" y="4" width="18" height="5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M4.5 9V20H19.5V9" fill="none" stroke="currentColor" stroke-width="2.4"/><line x1="9" y1="14" x2="15" y2="14" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"/>`,

  tag: `<path d="M3 4H12.5L21 12.5L12.5 21L4 12.5V4Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="miter"/><rect x="7" y="7" width="3" height="3" fill="currentColor"/>`,

  folder: `<path d="M3 5H10L12.5 8H21V19H3V5Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="miter"/><line x1="3" y1="11.5" x2="21" y2="11.5" stroke="currentColor" stroke-width="2"/>`,

  about: `<rect x="3" y="4" width="18" height="16" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="6.5" y="7.5" width="4.5" height="4.5" fill="currentColor"/><line x1="13.5" y1="8.5" x2="18" y2="8.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="square"/><line x1="13.5" y1="12.5" x2="18" y2="12.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="square"/><line x1="6.5" y1="16" x2="18" y2="16" stroke="currentColor" stroke-width="2.2" stroke-linecap="square"/>`,

  contact: `<rect x="3" y="5" width="18" height="14" fill="none" stroke="currentColor" stroke-width="2.4"/><polyline points="3,6 12,13.5 21,6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="miter"/>`,

  search: `<polygon points="6,3 14,3 17,6 17,14 14,17 6,17 3,14 3,6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="miter"/><line x1="15.5" y1="15.5" x2="21" y2="21" stroke="currentColor" stroke-width="2.8" stroke-linecap="square"/>`,

  calendar: `<rect x="3" y="5" width="18" height="16" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="3" y="5" width="18" height="4.5" fill="currentColor"/><line x1="8" y1="2.5" x2="8" y2="6" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"/><line x1="16" y1="2.5" x2="16" y2="6" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"/><rect x="7" y="13" width="3" height="3" fill="currentColor"/><rect x="13" y="13" width="3" height="3" fill="currentColor"/>`,

  clock: `<rect x="3" y="3" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4"/><polyline points="12,7 12,12 16.5,12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" stroke-linejoin="miter"/>`,

  'arrow-right': `<line x1="3" y1="12" x2="19" y2="12" stroke="currentColor" stroke-width="2.6" stroke-linecap="square"/><polyline points="13.5,6 19.5,12 13.5,18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square" stroke-linejoin="miter"/>`,

  'arrow-left': `<line x1="21" y1="12" x2="5" y2="12" stroke="currentColor" stroke-width="2.6" stroke-linecap="square"/><polyline points="10.5,6 4.5,12 10.5,18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square" stroke-linejoin="miter"/>`,

  'arrow-up': `<line x1="12" y1="21" x2="12" y2="5" stroke="currentColor" stroke-width="2.6" stroke-linecap="square"/><polyline points="6,10.5 12,4.5 18,10.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square" stroke-linejoin="miter"/>`,

  'chevron-down': `<polyline points="5,9 12,16 19,9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square" stroke-linejoin="miter"/>`,

  'chevron-up': `<polyline points="5,15 12,8 19,15" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square" stroke-linejoin="miter"/>`,

  close: `<line x1="5" y1="5" x2="19" y2="19" stroke="currentColor" stroke-width="2.8" stroke-linecap="square"/><line x1="19" y1="5" x2="5" y2="19" stroke="currentColor" stroke-width="2.8" stroke-linecap="square"/>`,

  copy: `<rect x="8" y="8" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2"/><polyline points="16,8 16,4 4,4 4,16 8,16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="miter"/>`,

  check: `<polyline points="4,12.5 9.5,18 20,6.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="square" stroke-linejoin="miter"/>`,

  font: `<line x1="3" y1="5" x2="14" y2="5" stroke="currentColor" stroke-width="2.6" stroke-linecap="square"/><line x1="8.5" y1="5" x2="8.5" y2="19.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="square"/><line x1="14" y1="11.5" x2="21.5" y2="11.5" stroke="currentColor" stroke-width="2.3" stroke-linecap="square"/><line x1="17.75" y1="11.5" x2="17.75" y2="19.5" stroke="currentColor" stroke-width="2.3" stroke-linecap="square"/>`,

  immersive: `<polyline points="3,9 3,3 9,3" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square"/><polyline points="15,3 21,3 21,9" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square"/><polyline points="21,15 21,21 15,21" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square"/><polyline points="9,21 3,21 3,15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square"/><rect x="9" y="9" width="6" height="6" fill="currentColor"/>`,

  list: `<rect x="3" y="5" width="3.5" height="3.5" fill="currentColor"/><line x1="9.5" y1="6.75" x2="21" y2="6.75" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"/><rect x="3" y="10.25" width="3.5" height="3.5" fill="currentColor"/><line x1="9.5" y1="12" x2="21" y2="12" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"/><rect x="3" y="15.5" width="3.5" height="3.5" fill="currentColor"/><line x1="9.5" y1="17.25" x2="18" y2="17.25" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"/>`,

  pin: `<rect x="6" y="3" width="12" height="4" fill="currentColor"/><path d="M8 7V13L5 16H19L16 13V7" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="miter"/><line x1="12" y1="16" x2="12" y2="21.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="square"/>`,

  link: `<polyline points="14,4 20,4 20,10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"/><line x1="11" y1="13" x2="20" y2="4" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"/><polyline points="17,14 17,20 4,20 4,7 10,7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"/>`,

  comment: `<polygon points="3,4 21,4 21,16 11,16 6,21 6,16 3,16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="miter"/><line x1="7.5" y1="8.5" x2="16.5" y2="8.5" stroke="currentColor" stroke-width="2" stroke-linecap="square"/><line x1="7.5" y1="12" x2="13.5" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="square"/>`,

  user: `<rect x="3" y="3" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="9" y="6.5" width="6" height="6" fill="currentColor"/><path d="M6 20V16.5H18V20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="miter"/>`,

  shuffle: `<polyline points="3,7 9,7 15,17 20,17" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="miter"/><polyline points="3,17 9,17 15,7 20,7" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="miter"/><polyline points="17.5,4.5 20.5,7 17.5,9.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square"/><polyline points="17.5,14.5 20.5,17 17.5,19.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square"/>`,

  register: `<circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/><line x1="12" y1="2" x2="12" y2="22" stroke="currentColor" stroke-width="2"/><line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" stroke-width="2"/><rect x="10" y="10" width="4" height="4" fill="currentColor"/>`,

  edit: `<polygon points="4,20 5.5,14.5 16,4 20,8 9.5,18.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="miter"/><line x1="13.5" y1="6.5" x2="17.5" y2="10.5" stroke="currentColor" stroke-width="2.2"/>`,
}

hexo.extend.helper.register('nb_icon', function (name, className) {
  const body = ICONS[name] || ICONS.register
  const cls = className ? `nb-icon ${className}` : 'nb-icon'
  return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`
})
