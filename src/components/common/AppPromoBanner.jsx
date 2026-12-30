import React from 'react';
import '../../styles/app-promo.css';

export default function AppPromoBanner({ marginTop }) {
  return (
    <div
      className="school-books-app-promo"
      role="region"
      aria-label="Lakshya Career Academy Mobile App"
      style={marginTop ? { marginTop } : undefined}
    >
      <div className="app-promo__content">
        <div className="app-promo__badge">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
            <line x1="12" y1="18" x2="12.01" y2="18" />
          </svg>
          <span data-txt="MOBILE APP">MOBILE APP</span>
        </div>

        <h2 className="app-promo__title">
          <span data-txt="Learn Anytime, Anywhere">Learn Anytime, Anywhere</span>
        </h2>

        <p className="app-promo__desc">
          <span data-txt="Access Lakshya Academy learning resources through our mobile app.">
            Access Lakshya Academy learning resources through our mobile app.
          </span>
        </p>

        <div className="app-promo__cta-row">
          <a
            href="https://play.google.com/store/apps/details?id=com.fzgiut.amgdvl"
            target="_blank"
            rel="noopener noreferrer"
            className="app-promo__btn"
            title="Download Lakshya Academy App on Google Play"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M3.609 1.814L13.793 12 3.61 22.186c-.38-.45-.61-1.03-.61-1.686V3.5c0-.656.23-1.236.609-1.686zm11.255 11.256l2.127-2.127c.58-.58.58-1.52 0-2.1l-2.127-2.127-3.071 3.07 3.071 3.071zM10.724 9.87L4.93 3.51c.22-.09.47-.14.73-.14.47 0 .91.17 1.25.46l7.814 4.51-4 1.53zm0 4.26l4 1.53-7.814 4.51c-.34.29-.78.46-1.25.46-.26 0-.51-.05-.73-.14l5.794-6.36z" />
            </svg>
            <span data-txt="Download App">Download App</span>
          </a>
          <div className="app-promo__google-badge">
            <span className="app-promo__google-sub" data-txt="GET IT ON">GET IT ON</span>
            <span className="app-promo__google-main">Google Play</span>
          </div>
        </div>
      </div>

      <div className="app-promo__card-showcase" aria-hidden="true">
        <div className="app-device-card">
          <div className="app-device-card__top">
            <div className="app-device-card__icon-box">
              <img
                src="/assets/img/logo.png"
                alt="Lakshya Career Academy"
                className="app-device-card__logo"
                loading="lazy"
                width="600"
                height="209"
                decoding="async"
              />
            </div>
            <div className="app-device-card__info">
              <span className="app-device-card__name">Lakshya Academy</span>
              <span className="app-device-card__meta" data-txt="Official Learning App">Official Learning App</span>
            </div>
          </div>
          <div className="app-device-card__rating">
            <div className="app-device-stars">★★★★★</div>
            <span className="app-device-score">4.9 • Free</span>
          </div>
          <div className="app-device-card__chips">
            <span className="app-device-chip">MPSC &amp; UPSC</span>
            <span className="app-device-chip">Notes &amp; PYQs</span>
          </div>
        </div>
      </div>
    </div>
  );
}
