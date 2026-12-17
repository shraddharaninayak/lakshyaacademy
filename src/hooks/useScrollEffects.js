import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function useScrollEffects() {
  const { pathname, hash } = useLocation();

  // Scroll to top or hash target on navigation
  useEffect(() => {
    if (hash && hash !== '#') {
      const id = hash.replace(/^#/, '');
      const timer = setTimeout(() => {
        const target = document.getElementById(id);
        if (target) {
          const top = Math.max(0, target.getBoundingClientRect().top + window.pageYOffset - 100);
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 120);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  // IntersectionObserver reveals + counter animations + parallax per route render
  useEffect(() => {
    const revealElements = Array.from(
      document.querySelectorAll(
        '[data-animate="fade"], .reveal, .reveal-fade-up, .reveal-fade-in, .reveal-slide-left, .reveal-slide-right, .img-reveal-mask, .line-reveal, .director-card, .director-card-home'
      )
    );

    const checkInViewport = () => {
      const winHeight = window.innerHeight;
      revealElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < winHeight + 100) {
          el.classList.add('is-revealed');
        }
      });
    };

    checkInViewport();

    let obs;
    if ('IntersectionObserver' in window && revealElements.length) {
      obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              obs.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '50px 0px 50px 0px', threshold: 0.02 }
      );
      revealElements.forEach((el) => obs.observe(el));
    } else {
      revealElements.forEach((el) => el.classList.add('is-revealed'));
    }

    const safetyTimer = setTimeout(() => {
      revealElements.forEach((el) => el.classList.add('is-revealed'));
    }, 650);

    // Odometer counter animation
    const counters = Array.from(document.querySelectorAll('.counter-val, [data-count]'));
    const animateValue = (el, endValue) => {
      if (el.dataset.animated === 'true') return;
      el.dataset.animated = 'true';
      const duration = 1400;
      const startTime = performance.now();
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        el.textContent = `${prefix}${Math.floor(endValue * eased)}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = `${prefix}${endValue}${suffix}`;
        }
      };
      requestAnimationFrame(tick);
    };

    let counterObs;
    if ('IntersectionObserver' in window && counters.length) {
      counterObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const targetVal = parseInt(entry.target.dataset.count || entry.target.textContent.replace(/[^0-9]/g, ''), 10);
              if (!Number.isNaN(targetVal)) animateValue(entry.target, targetVal);
              counterObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      counters.forEach((c) => counterObs.observe(c));
    }

    return () => {
      clearTimeout(safetyTimer);
      if (obs) obs.disconnect();
      if (counterObs) counterObs.disconnect();
    };
  }, [pathname]);
}
