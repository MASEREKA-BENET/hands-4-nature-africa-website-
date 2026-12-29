import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const targets = document.querySelectorAll('main > section:not(.cinematic-hero), main .programme-card, main .approach-item, main .planned-card, main .resource-card, main .involve-card, main .value, main .media-categories > div, main .project-feature-card, main .empty-feature');
    targets.forEach((element, index) => {
      element.classList.add('scroll-reveal');
      if (element.matches('.programme-card, .approach-item, .planned-card, .resource-card, .involve-card, .value, .media-categories > div')) element.style.setProperty('--reveal-order', String(index % 8));
    });
    if (!('IntersectionObserver' in window)) {
      targets.forEach((element) => element.classList.add('scroll-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('scroll-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
