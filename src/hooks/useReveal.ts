import { useEffect, useRef } from 'react';

// Reveal-on-scroll that also picks up elements added later (e.g. cards
// appearing after a filter/search change) instead of only the initial set.
export function useReveal<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    const observeAll = () =>
      el
        .querySelectorAll<HTMLElement>('.reveal:not(.reveal-visible)')
        .forEach((t) => observer.observe(t));

    observeAll();

    const mutation = new MutationObserver(() => observeAll());
    mutation.observe(el, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutation.disconnect();
    };
  }, []);

  return ref;
}
