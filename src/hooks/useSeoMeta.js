import { useEffect } from 'react';
import { getSeoForPath, SITE_ORIGIN } from '../data/seoConfig';

function upsertMeta(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attrs).forEach(([k, v]) => {
      if (k !== 'content') el.setAttribute(k, v);
    });
    document.head.appendChild(el);
  }
  if (attrs.content !== undefined) {
    el.setAttribute('content', attrs.content);
  }
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function useSeoMeta(pathname) {
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const seo = getSeoForPath(pathname);

    document.title = seo.title;
    upsertMeta('meta[name="description"]', { name: 'description', content: seo.description });
    upsertMeta('meta[name="keywords"]', { name: 'keywords', content: seo.keywords });

    // Preserve temporary Vercel noindex rule strictly on *.vercel.app subdomains
    const isVercelPreview = /(^|\.)vercel\.app$/i.test(window.location.hostname);
    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: isVercelPreview
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    });

    const canonUrl = seo.canonical || `${SITE_ORIGIN}${seo.slug === '/' ? '/' : seo.slug}`;
    upsertLink('canonical', canonUrl);

    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: seo.title });
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: seo.description });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonUrl });
    if (seo.ogImage) {
      upsertMeta('meta[property="og:image"]', { property: 'og:image', content: seo.ogImage });
      upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: seo.ogImage });
    }
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: seo.title });
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: seo.description });

    let ldEl = document.head.querySelector('script[type="application/ld+json"]');
    if (!ldEl) {
      ldEl = document.createElement('script');
      ldEl.setAttribute('type', 'application/ld+json');
      document.head.appendChild(ldEl);
    }
    ldEl.textContent = JSON.stringify(seo.schema, null, 2);
  }, [pathname]);
}
