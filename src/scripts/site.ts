import { track } from '../lib/analytics';

window.__siteReady = true;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Sticky header becomes compact on scroll ---------- */
const header = document.querySelector<HTMLElement>('[data-header]');
if (header) {
  let ticking = false;
  const update = () => {
    header.classList.toggle('is-compact', window.scrollY > 24);
    ticking = false;
  };
  update();
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
}

/* ---------- Desktop dropdowns & mega menu (disclosure pattern) ---------- */
const dropdowns = Array.from(document.querySelectorAll<HTMLElement>('[data-dropdown]'));
const closeAll = (except?: HTMLElement) => {
  for (const d of dropdowns) if (d !== except) setOpen(d, false);
};
function setOpen(item: HTMLElement, open: boolean) {
  const btn = item.querySelector<HTMLButtonElement>('[data-toggle]');
  const panel = item.querySelector<HTMLElement>('[data-panel]');
  if (!btn || !panel) return;
  btn.setAttribute('aria-expanded', String(open));
  panel.classList.toggle('is-open', open);
}
for (const item of dropdowns) {
  const btn = item.querySelector<HTMLButtonElement>('[data-toggle]');
  const panel = item.querySelector<HTMLElement>('[data-panel]');
  if (!btn || !panel) continue;
  btn.hidden = false;
  let hoverTimer: number | undefined;
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = btn.getAttribute('aria-expanded') !== 'true';
    closeAll(item);
    setOpen(item, open);
    if (open) panel.querySelector<HTMLElement>('a')?.focus();
  });
  // Pointer hover opens with a short intent delay (mouse only).
  item.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse') return;
    window.clearTimeout(hoverTimer);
    hoverTimer = window.setTimeout(() => { closeAll(item); setOpen(item, true); }, 90);
  });
  item.addEventListener('pointerleave', (e) => {
    if (e.pointerType !== 'mouse') return;
    window.clearTimeout(hoverTimer);
    hoverTimer = window.setTimeout(() => setOpen(item, false), 180);
  });
  item.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      setOpen(item, false);
      btn.focus();
    }
  });
  item.addEventListener('focusout', (e) => {
    const next = e.relatedTarget as Node | null;
    if (next && !item.contains(next)) setOpen(item, false);
  });
}
document.addEventListener('click', (e) => {
  if (!(e.target as HTMLElement).closest('[data-dropdown]')) closeAll();
});

/* ---------- Mobile nav: close on Escape and on in-page navigation ---------- */
const mnav = document.querySelector<HTMLDetailsElement>('[data-mnav]');
if (mnav) {
  const summary = mnav.querySelector('summary');
  const sync = () => summary?.setAttribute('aria-expanded', String(mnav.open));
  sync();
  mnav.addEventListener('toggle', sync);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mnav.open) { mnav.open = false; summary?.focus(); }
  });
  window.matchMedia('(min-width: 1080px)').addEventListener('change', (m) => { if (m.matches) mnav.open = false; });
}

/* ---------- Staggered reveals ---------- */
const reveals = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
if (reduceMotion || !('IntersectionObserver' in window)) {
  reveals.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  reveals.forEach((el) => {
    // Anything already in view on load is shown immediately (no flash of hidden content).
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.95) el.classList.add('is-in');
    else io.observe(el);
  });
}

/* ---------- Outbound visits to the dedicated websites ---------- */
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-outbound]');
  if (a) track('Outbound visit', { destination: a.dataset.outbound || '', location: location.pathname });
});
