/* Shared behaviour for every page: hand-drawn doodles, light/dark mode,
   mobile menu, filters, copy buttons and the current year. */
{
  const S = 'fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';
  const doodles = {
    helix: `<svg viewBox="0 0 120 240" aria-hidden="true"><g ${S}>
      <path d="M30 10c0 40 60 40 60 80s-60 40-60 80 60 40 60 60" stroke="var(--mint-ink)" stroke-width="7"/>
      <path d="M90 10c0 40-60 40-60 80s60 40 60 80-60 40-60 60" stroke="var(--lav-ink)" stroke-width="7"/>
      <path d="M38 30h44M52 50h16M38 70h44M38 110h44M52 130h16M38 150h44M38 190h44M52 210h16" stroke="var(--peach-ink)" stroke-width="4" stroke-dasharray="1 9"/>
      <path d="M40 31h40M40 69h40M40 111h40M40 149h40M40 191h40" stroke-width="3"/></g></svg>`,
    cell: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}>
      <path d="M32 5c14 0 27 9 27 26 0 18-12 28-28 28C15 59 5 47 5 32 5 16 18 5 32 5z" fill="var(--mint)"/>
      <path d="M33 20c7 0 12 5 12 12s-5 11-12 11-12-4-12-11 5-12 12-12z" fill="var(--lav)"/>
      <circle cx="35" cy="30" r="3" fill="currentColor"/><path d="M13 22l3 2M48 49l3 2M14 44l3-1M50 15l-2 3"/></g></svg>`,
    flask: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}>
      <path d="M24 6h16M27 6v18L12 50c-2 5 1 8 6 8h28c5 0 8-3 6-8L37 24V6"/>
      <path d="M17 42h30l5 9c1 3-1 5-4 5H16c-3 0-5-2-4-5z" fill="var(--rose)"/>
      <circle cx="28" cy="49" r="2.5"/><circle cx="37" cy="46" r="1.8"/><path d="M45 14c3-2 6-1 7 2M49 6l1 3"/></g></svg>`,
    microscope: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}>
      <path d="M26 8l10 6-12 20-10-6z" fill="var(--sky)"/><path d="M20 38l-4 6M30 12l4-6 6 4-3 5"/>
      <path d="M36 28c10 2 14 10 12 20M12 56h40M30 56c0-5 4-8 10-8"/><path d="M22 46h14"/></g></svg>`,
    laptop: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}>
      <rect x="11" y="12" width="42" height="29" rx="4" fill="var(--lav)"/>
      <path d="M5 49h54l-4 6H9z" fill="var(--surface)"/><path d="M18 22l5 4-5 4M27 31h9"/></g></svg>`,
    tree: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}>
      <path d="M8 32h10M18 16v32M18 16h14M18 48h14M32 9v14M32 9h12M32 23h12M32 41v14M32 41h12M32 55h12"/>
      <circle cx="49" cy="9" r="4" fill="var(--mint)"/><circle cx="49" cy="23" r="4" fill="var(--lav)"/>
      <circle cx="49" cy="41" r="4" fill="var(--peach)"/><circle cx="49" cy="55" r="4" fill="var(--sky)"/></g></svg>`,
    umap: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}><path d="M6 6v52h52"/></g>
      <g fill="var(--mint-ink)"><circle cx="18" cy="18" r="3"/><circle cx="23" cy="14" r="3"/><circle cx="16" cy="24" r="3"/><circle cx="24" cy="21" r="3"/></g>
      <g fill="var(--lav-ink)"><circle cx="44" cy="16" r="3"/><circle cx="50" cy="20" r="3"/><circle cx="46" cy="24" r="3"/></g>
      <g fill="var(--peach-ink)"><circle cx="30" cy="42" r="3"/><circle cx="36" cy="46" r="3"/><circle cx="28" cy="49" r="3"/><circle cx="38" cy="39" r="3"/><circle cx="44" cy="44" r="3"/></g></svg>`,
    molecule: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}>
      <path d="M8 24l12-7 12 7v14l-12 7-12-7z" fill="var(--butter)"/><path d="M32 24l12-7 12 7v14l-12 7-12-7z" fill="var(--peach)"/>
      <path d="M44 17V7M8 24l-5-3M20 45v10M14 30v8M50 30v8"/><circle cx="44" cy="6" r="2" fill="currentColor"/></g></svg>`,
    virus: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}>
      <circle cx="32" cy="32" r="16" fill="var(--rose)"/>
      <path d="M32 16V7M32 48v9M16 32H7M48 32h9M21 21l-6-6M43 43l6 6M43 21l6-6M21 43l-6 6"/>
      <circle cx="32" cy="6" r="2.5"/><circle cx="58" cy="32" r="2.5"/><circle cx="6" cy="32" r="2.5"/><circle cx="32" cy="58" r="2.5"/>
      <circle cx="27" cy="29" r="2.5"/><circle cx="37" cy="37" r="2"/></g></svg>`,
    antibody: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}>
      <path d="M32 60V34L14 14M32 34l18-20" stroke-width="7" stroke="var(--sky-ink)"/>
      <path d="M26 58V36L10 18M38 58V36l16-18"/><path d="M8 8l4 4M56 8l-4 4"/></g></svg>`,
    sprout: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}>
      <path d="M32 58V28"/><path d="M32 34C30 20 20 14 8 15c0 13 10 20 24 19z" fill="var(--mint)"/>
      <path d="M32 28c2-12 11-17 22-16 0 11-9 17-22 16z" fill="var(--butter)"/><path d="M18 58h28"/></g></svg>`,
    cap: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}>
      <path d="M4 24l28-12 28 12-28 12z" fill="var(--lav)"/><path d="M16 30v14c8 7 24 7 32 0V30"/><path d="M54 27v16"/><circle cx="54" cy="46" r="3" fill="var(--butter)"/></g></svg>`,
    book: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}>
      <path d="M8 12c9-2 17 0 24 5v38c-7-5-15-7-24-5z" fill="var(--peach)"/><path d="M56 12c-9-2-17 0-24 5v38c7-5 15-7 24-5z" fill="var(--sky)"/>
      <path d="M14 24c4 0 8 1 12 3M14 32c4 0 8 1 12 3M38 27c4-2 8-3 12-3"/></g></svg>`,
    chart: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}>
      <path d="M6 6v52h52"/><rect x="14" y="34" width="8" height="24" fill="var(--mint)"/><rect x="28" y="20" width="8" height="38" fill="var(--lav)"/><rect x="42" y="40" width="8" height="18" fill="var(--peach)"/></g></svg>`,
    tubes: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}>
      <path d="M14 8v38a6 6 0 0012 0V8M38 8v38a6 6 0 0012 0V8M10 8h20M34 8h20"/>
      <path d="M14 30h12v16a6 6 0 01-12 0z" fill="var(--sky)"/><path d="M38 24h12v22a6 6 0 01-12 0z" fill="var(--butter)"/><path d="M4 58h56"/></g></svg>`,
    mail: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}><rect x="6" y="14" width="52" height="36" rx="6" fill="var(--peach)"/><path d="M8 18l24 18 24-18"/></g></svg>`,
    link: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}><rect x="8" y="8" width="48" height="48" rx="10" fill="var(--sky)"/><path d="M20 28v16M20 20v1M30 44V28M30 34c0-4 3-6 7-6s7 2 7 6v10"/></g></svg>`,
    code: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}><rect x="6" y="10" width="52" height="44" rx="8" fill="var(--lav)"/><path d="M24 24l-8 8 8 8M40 24l8 8-8 8M35 20l-6 24"/></g></svg>`,
    pin: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}><path d="M32 58S12 38 12 24a20 20 0 0140 0c0 14-20 34-20 34z" fill="var(--mint)"/><circle cx="32" cy="24" r="7" fill="var(--surface)"/></g></svg>`,
    star: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}><path d="M32 6l7 16 17 2-13 12 4 17-15-9-15 9 4-17L8 24l17-2z" fill="var(--butter)"/></g></svg>`,
    people: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}><circle cx="22" cy="22" r="8" fill="var(--rose)"/><circle cx="44" cy="26" r="6" fill="var(--sky)"/><path d="M6 54c0-10 7-17 16-17s16 7 16 17M34 54c0-8 4-14 10-14s12 6 12 14"/></g></svg>`,
    lab: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}><path d="M10 54h44M14 54V28l18-14 18 14v26" fill="var(--mint)"/><path d="M26 54V40h12v14M24 30h16"/></g></svg>`,
    gear: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}><path d="M28 6h8l2 8 6 3 7-4 6 6-4 7 3 6 8 2v8l-8 2-3 6 4 7-6 6-7-4-6 3-2 8h-8l-2-8-6-3-7 4-6-6 4-7-3-6-8-2v-8l8-2 3-6-4-7 6-6 7 4 6-3z" fill="var(--butter)"/><circle cx="32" cy="32" r="9" fill="var(--surface)"/></g></svg>`,
    terminal: `<svg viewBox="0 0 64 64" aria-hidden="true"><g ${S}><rect x="6" y="10" width="52" height="44" rx="8" fill="var(--mint)"/><path d="M6 20h52M16 30l7 6-7 6M28 44h14"/><circle cx="12" cy="15" r="1" fill="currentColor"/><circle cx="17" cy="15" r="1" fill="currentColor"/></g></svg>`,
    logo: `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="var(--lav)"/><g ${S}><path d="M22 10c0 12 20 12 20 22S22 42 22 54" stroke="var(--mint-ink)" stroke-width="4"/><path d="M42 10c0 12-20 12-20 22s20 10 20 22" stroke="var(--lav-ink)" stroke-width="4"/><path d="M25 18h14M25 46h14"/></g></svg>`
  };
  for (const el of document.querySelectorAll('[data-doodle]')) {
    el.innerHTML = doodles[el.dataset.doodle] || '';
  }

  // Theme: follows the device until the visitor picks one, then remembers it.
  const root = document.documentElement;
  const tbtn = document.querySelector('.theme');
  const label = () => {
    if (!tbtn) return;
    const dark = root.dataset.theme === 'dark';
    tbtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    tbtn.title = dark ? 'Light mode' : 'Dark mode';
  };
  label();
  tbtn?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('sas-theme', root.dataset.theme); } catch (e) {}
    label();
  });

  // Mobile menu
  const menu = document.querySelector('.menu');
  const links = document.getElementById('links');
  const close = () => { links?.classList.remove('open'); menu?.setAttribute('aria-expanded', 'false'); };
  menu?.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  document.addEventListener('click', e => { if (links?.classList.contains('open') && !e.target.closest('.nav')) close(); });

  // Filter chips (projects and publications)
  for (const group of document.querySelectorAll('.filters')) {
    const chips = group.querySelectorAll('.chip');
    const items = document.querySelectorAll(group.dataset.items);
    chips.forEach(chip => chip.addEventListener('click', () => {
      chips.forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
      const f = chip.dataset.filter;
      items.forEach(it => { it.hidden = f !== 'all' && !it.dataset.type.split(' ').includes(f); });
    }));
  }

  // Copy buttons
  for (const b of document.querySelectorAll('[data-copy]')) {
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied!'; }
      catch (e) { b.textContent = 'Select & copy'; }
      setTimeout(() => { b.textContent = 'Copy'; }, 1800);
    });
  }

  // DNA ribbon
  for (const r of document.querySelectorAll('.ribbon .track')) {
    const seq = 'ATGCGTACCTGAGCTTACGGATCCATGCAAGTCGATCGGTACCATGTTAGCCGATACGTTGCA';
    const html = [...seq].map(b => `<b class="${b}">${b}</b>`).join('');
    r.innerHTML = html + ' · ' + html + ' · ' + html + ' · ' + html + ' · ';
  }

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}
