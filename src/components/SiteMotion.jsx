import { useEffect } from 'react';

export default function SiteMotion() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const revealTargets = Array.from(document.querySelectorAll('[data-reveal]'));
    const progressTargets = Array.from(document.querySelectorAll('[data-scroll-scene]'));
    if (reduced.matches) {
      revealTargets.forEach(element => element.setAttribute('data-visible', 'true'));
      return undefined;
    }
    document.documentElement.classList.add('motion-ready');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.setAttribute('data-visible', 'true');
        observer.unobserve(entry.target);
      }
    }), { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    revealTargets.forEach(element => observer.observe(element));
    let frame = 0;
    const update = () => {
      frame = 0;
      progressTargets.forEach(element => {
        const rect = element.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (innerHeight - rect.top) / (innerHeight + rect.height)));
        element.style.setProperty('--scene-progress', progress.toFixed(4));
        if (element.classList.contains('connect-page')) {
          const entrance = Math.min(1, Math.max(0, (innerHeight * 1.08 - rect.top) / (innerHeight * .58)));
          const easedEntrance = entrance * entrance * (3 - 2 * entrance);
          element.style.setProperty('--connect-enter', easedEntrance.toFixed(4));
        }
      });
    };
    const requestUpdate = () => { if (!frame) frame = requestAnimationFrame(update); };
    addEventListener('scroll', requestUpdate, { passive: true });
    addEventListener('resize', requestUpdate, { passive: true });
    update();
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('motion-ready');
      removeEventListener('scroll', requestUpdate);
      removeEventListener('resize', requestUpdate);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
