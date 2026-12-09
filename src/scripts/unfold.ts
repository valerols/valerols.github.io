// Shared by paper cards (abstract) and the timeline (detail line): an element marked `.foldable` unfolds its `.unfold`
// panel on a computer when the pointer rests on it for a moment (180 ms) and folds 120 ms after it leaves, so passing
// over a list does not make it jump. A tap, click or Enter pins it open until repeated. Links inside stay links.
export function initFoldables() {
  const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  document.querySelectorAll<HTMLElement>('.foldable').forEach((el) => {
    if (el.dataset.ready) return;
    el.dataset.ready = '1';
    let pinned = false, openT = 0, closeT = 0;
    const set = (open: boolean) => { el.classList.toggle('open', open); el.setAttribute('aria-expanded', String(open)); };
    const toggle = () => { pinned = !el.classList.contains('open') || !pinned; set(pinned); };
    el.addEventListener('click', (e) => { if (!(e.target as HTMLElement).closest('a')) toggle(); });
    el.addEventListener('keydown', (e) => { if (e.target === el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle(); } });
    if (canHover) {
      el.addEventListener('mouseenter', () => { clearTimeout(closeT); openT = window.setTimeout(() => set(true), 180); });
      el.addEventListener('mouseleave', () => { clearTimeout(openT); if (!pinned) closeT = window.setTimeout(() => set(false), 120); });
    }
  });
}
