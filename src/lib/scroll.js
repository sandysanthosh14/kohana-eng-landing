export const lenisRef = { current: null };

export function scrollToHash(hash) {
  const el = document.querySelector(hash);
  if (!el) return;
  if (lenisRef.current) lenisRef.current.scrollTo(el, { duration: 1.6 });
  else el.scrollIntoView();
}
