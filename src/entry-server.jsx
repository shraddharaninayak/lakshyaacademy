import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { getSeoForPath, SEO_ROUTES } from './data/seoConfig';

export { SEO_ROUTES };

export function render(url) {
  const html = renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>
  );
  const seo = getSeoForPath(url);
  return { html, seo };
}
