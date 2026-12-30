/* Small, bundled line icons; no network dependency. */
(()=>{
const icons={
 'settings-2':'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="3" fill="currentColor" stroke="none"/><circle cx="15" cy="17" r="3" fill="currentColor" stroke="none"/>',
 'settings':'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>',
 'plus':'<path d="M12 5v14M5 12h14"/>','x':'<path d="m6 6 12 12M18 6 6 18"/>','check':'<path d="m5 12 4 4 10-10"/>',
 'chevron-left':'<path d="m15 5-7 7 7 7"/>','chevron-right':'<path d="m9 5 7 7-7 7"/>','chevron-up':'<path d="m5 15 7-7 7 7"/>','chevron-down':'<path d="m5 9 7 7 7-7"/>',
 'calendar-days':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h1m6 0h1m-8 3h1m6 0h1"/>',
 'calendar-range':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 5h10"/>',
 'calendar-clock':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/><circle cx="15" cy="16" r="3"/><path d="M15 14v2l1 1"/>',
 'lock-keyhole':'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
 'pencil':'<path d="m4 16-1 5 5-1L20 8l-4-4L4 16m11-11 4 4"/>',
 'timer':'<circle cx="12" cy="14" r="8"/><path d="M9 3h6m-3 3V3m0 5v6l3 2"/>',
 'chart-no-axes-column':'<path d="M6 20V12m6 8V4m6 16V8" stroke-width="3"/>',
 'play':'<path d="m8 5 12 7-12 7z" fill="currentColor" stroke="none"/>','pause':'<path d="M8 5v14m8-14v14" stroke-width="3"/>',
 'rotate-ccw':'<path d="M5 8a8 8 0 1 1-1 6m1-12v6h6"/>','rotate-3d':'<path d="M5 8a8 8 0 1 1-1 6m1-12v6h6"/>',
 'arrow-up-right':'<path d="M6 18 18 6M8 6h10v10"/>','layers':'<path d="m12 3 9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
 'zap':'<path d="m13 2-9 12h8l-1 8 9-12h-8z"/>','file-text':'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
 'calculator':'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8m-8 5h1m6 0h1m-8 4h1m6 0h1"/>',
 'waves':'<path d="M2 8c4-5 6 5 10 0s6 5 10 0M2 16c4-5 6 5 10 0s6 5 10 0"/>',
 'building-2':'<path d="M3 21h18M5 21V5h10v16m0-11h4v11M8 9h3m-3 4h3m-3 4h3"/>',
 'flame':'<path d="M13 3c1 6 7 6 7 12a8 8 0 0 1-16 0c0-4 3-7 6-9-1 4 1 5 3 5 1-3 1-5 0-8z"/>',
 'download':'<path d="M12 3v12m-5-5 5 5 5-5M4 19h16"/>','upload':'<path d="M12 16V4m-5 5 5-5 5 5M4 20h16"/>',
 'target':'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'
};
window.lucide={createIcons(){document.querySelectorAll('i[data-lucide]').forEach(el=>{let key=el.dataset.lucide;let path=icons[key]||'<circle cx="12" cy="12" r="8"/>';let svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('width','16');svg.setAttribute('height','16');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.7');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');svg.setAttribute('aria-hidden','true');svg.innerHTML=path;el.replaceWith(svg);})}};
})();
