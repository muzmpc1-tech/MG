// Shared access to the Lenis smooth-scroll instance.
let lenis = null;

export const setLenis = (instance) => {
  lenis = instance;
};

export const getLenis = () => lenis;

export function scrollToId(id, immediate = false) {
  if (typeof document === 'undefined') return false;
  const el = id === 'top' ? document.body : document.getElementById(id);
  if (!el) return false;
  if (lenis) {
    lenis.scrollTo(id === 'top' ? 0 : el, { offset: id === 'top' ? 0 : -72, immediate, duration: 1.4 });
  } else {
    el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth', block: 'start' });
  }
  return true;
}

export function lockScroll(locked) {
  if (lenis) (locked ? lenis.stop() : lenis.start());
  document.documentElement.style.overflow = locked ? 'hidden' : '';
}
