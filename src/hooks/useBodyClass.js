import { useEffect } from 'react';
import { getSeoForPath } from '../data/seoConfig';

export function useBodyClass(pathname, overrideClass = '') {
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const seo = getSeoForPath(pathname);
    const baseClasses = (overrideClass || seo.bodyClass || '').split(/\s+/).filter(Boolean);
    const isMr = document.body.classList.contains('lang-mr');

    document.body.className = '';
    baseClasses.forEach((cls) => document.body.classList.add(cls));
    if (isMr) document.body.classList.add('lang-mr');

    return () => {
      baseClasses.forEach((cls) => document.body.classList.remove(cls));
    };
  }, [pathname, overrideClass]);
}
