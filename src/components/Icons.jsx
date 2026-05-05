// Lightweight inline-SVG icons. Keep stroke-only for the accent palette to work cleanly.

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' };

export function Icon({ name, size = 22 }) {
  const props = { width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': true };
  switch (name) {
    case 'droplet':
      return (<svg {...props}><path {...stroke} d="M12 3.5c3 4 6 7 6 10.5a6 6 0 1 1-12 0c0-3.5 3-6.5 6-10.5z"/><path {...stroke} d="M9 14a3 3 0 0 0 3 3"/></svg>);
    case 'thyroid':
      return (<svg {...props}><path {...stroke} d="M7 5h10l-1.2 5.5a4 4 0 0 1-3.8 3.1h0a4 4 0 0 1-3.8-3.1L7 5z"/><path {...stroke} d="M9 14l-1 5M15 14l1 5"/></svg>);
    case 'scale':
      return (<svg {...props}><circle {...stroke} cx="12" cy="12" r="9"/><path {...stroke} d="M12 7v5l3 2"/><path {...stroke} d="M9 17h6"/></svg>);
    case 'pcos':
      return (<svg {...props}><circle {...stroke} cx="12" cy="12" r="8"/><circle {...stroke} cx="9" cy="10" r="1.5"/><circle {...stroke} cx="14.5" cy="13" r="1.5"/><circle {...stroke} cx="11" cy="15" r="1"/></svg>);
    case 'bone':
      return (<svg {...props}><path {...stroke} d="M6 6a2.5 2.5 0 0 1 4-1.5L18 13a2.5 2.5 0 1 1-3 3L7 8A2.5 2.5 0 0 1 6 6z"/></svg>);
    case 'pituitary':
      return (<svg {...props}><circle {...stroke} cx="12" cy="10" r="4"/><path {...stroke} d="M12 14v6M9 17h6"/></svg>);
    case 'arrow-right':
      return (<svg {...props}><path {...stroke} d="M5 12h14M13 6l6 6-6 6"/></svg>);
    case 'phone':
      return (<svg {...props}><path {...stroke} d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>);
    case 'whatsapp':
      return (<svg {...props}><path {...stroke} d="M4 20l1.6-4.2A8 8 0 1 1 8 19l-4 1z"/><path {...stroke} d="M9 10c.5 2 2 3.5 4 4l1.5-1 2 1c0 1.5-1.5 2-2.5 2A6 6 0 0 1 8 10c0-1 .5-2.5 2-2.5L11 9 10 10z"/></svg>);
    case 'pin':
      return (<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden><path {...stroke} d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z"/><circle {...stroke} cx="12" cy="10" r="2.5"/></svg>);
    case 'directions':
      return (<svg {...props}><path {...stroke} d="M5 12h14M13 6l6 6-6 6"/></svg>);
    case 'menu':
      return (<svg {...props}><path {...stroke} d="M4 7h16M4 12h16M4 17h16"/></svg>);
    case 'close':
      return (<svg {...props}><path {...stroke} d="M6 6l12 12M18 6L6 18"/></svg>);
    case 'chevron-down':
      return (<svg {...props}><path {...stroke} d="M6 9l6 6 6-6"/></svg>);
    case 'check':
      return (<svg {...props}><path {...stroke} d="M5 12l4 4 10-10"/></svg>);
    case 'linkedin':
      return (<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden fill="currentColor"><path d="M4 4.5A2.5 2.5 0 1 1 6.5 7 2.5 2.5 0 0 1 4 4.5zM4.5 9h4v11h-4zM10.5 9h4v1.7c.6-1 2-2 4-2 4 0 4.5 2.5 4.5 5.7V20h-4v-5c0-1.4-.4-2.4-1.8-2.4-1.4 0-2.2.9-2.2 2.4v5h-4z"/></svg>);
    case 'twitter':
      return (<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden fill="currentColor"><path d="M18 4h3l-7 8 8 8h-6l-5-6-5 6H3l7-8L2 4h6l4.5 5.5z"/></svg>);
    case 'instagram':
      return (<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor"/></svg>);
    default:
      return null;
  }
}
