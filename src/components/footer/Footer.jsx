import React from 'react';
import { Link } from 'react-router-dom';

function ArrowIcon() {
  return (
    <span className="footer-card__arrow" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18l6-6-6-6" />
      </svg>
    </span>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__section--main">
        <div className="section section--large">
          <div className="footer__grid">
            <div className="footer__brand-col">
              <Link to="/" className="footer__logo">
                <img
                  src="/assets/img/lakshya-logo.png"
                  alt="Lakshya Career Academy Nashik"
                  className="footer__logo-img"
                  width="600"
                  height="209"
                  decoding="async"
                  loading="lazy"
                />
              </Link>
              <p className="footer__tagline">
                Nashik's dedicated coaching institute for MPSC State Services, Combine Group B, PSI Mains, STI, ASO, Saralseva and Talathi Bharti.
              </p>
              <div className="footer__socials">
                <a href="https://www.facebook.com/lakshyanashik" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="social-circle social-circle--facebook">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="#1877F2">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a href="https://www.instagram.com/the_lakshya_academy07/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-circle social-circle--instagram">
                  <svg viewBox="0 0 24 24" width="20" height="20">
                    <defs>
                      <linearGradient id="ig-grad-footer" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FFDC80" />
                        <stop offset="25%" stopColor="#F56040" />
                        <stop offset="50%" stopColor="#FD1D1D" />
                        <stop offset="75%" stopColor="#C13584" />
                        <stop offset="100%" stopColor="#833AB4" />
                      </linearGradient>
                    </defs>
                    <path fill="url(#ig-grad-footer)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a href="https://wa.me/917887878001" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="social-circle social-circle--whatsapp">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="#25D366">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2ZM12.05 20.16C10.57 20.16 9.12 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.8 7.37 7.5 3.67 12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.16 12.05 20.16ZM16.57 14.39C16.32 14.27 15.11 13.67 14.88 13.59C14.66 13.5 14.49 13.46 14.33 13.71C14.16 13.95 13.69 14.51 13.55 14.67C13.4 14.83 13.26 14.85 13.01 14.73C12.76 14.6 11.96 14.34 11.01 13.49C10.27 12.83 9.77 12.01 9.63 11.76C9.48 11.51 9.61 11.38 9.74 11.25C9.85 11.14 9.99 10.96 10.11 10.82C10.23 10.68 10.28 10.57 10.36 10.41C10.44 10.24 10.4 10.1 10.34 9.97C10.28 9.85 9.78 8.63 9.58 8.13C9.37 7.64 9.17 7.71 9.02 7.7C8.87 7.7 8.71 7.7 8.54 7.7C8.38 7.7 8.11 7.76 7.88 8.01C7.66 8.25 7.03 8.84 7.03 10.04C7.03 11.24 7.91 12.39 8.03 12.55C8.15 12.72 9.75 15.19 12.21 16.25C12.8 16.5 13.25 16.65 13.61 16.77C14.2 16.96 14.74 16.93 15.17 16.87C15.65 16.8 16.64 16.27 16.85 15.69C17.05 15.11 17.05 14.62 16.99 14.51C16.93 14.41 16.82 14.51 16.57 14.39Z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="footer__nav-col">
              <h4 className="footer__heading footer__heading--cards">All 7 Programs</h4>
              <div className="footer-nav-cards">
                <Link to="/course-rajyaseva" className="footer-card">
                  <span className="footer-card__icon-box" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 21h18M3 10h18M5 10v11M9 10v11M15 10v11M19 10v11M12 2L2 7h20L12 2z" />
                    </svg>
                  </span>
                  <span className="footer-card__label">Rajyaseva Examination</span>
                  <ArrowIcon />
                </Link>
                <Link to="/course-combine" className="footer-card">
                  <span className="footer-card__icon-box" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </span>
                  <span className="footer-card__label">Combine Group B (PSI/STI/ASO)</span>
                  <ArrowIcon />
                </Link>
                <Link to="/course-psi" className="footer-card">
                  <span className="footer-card__icon-box" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <polygon points="12 8 13.2 11 16.5 11.4 14 13.6 14.8 17 12 15.2 9.2 17 10 13.6 7.5 11.4 10.8 11" fill="none" />
                    </svg>
                  </span>
                  <span className="footer-card__label">PSI Mains &amp; Physical</span>
                  <ArrowIcon />
                </Link>
                <Link to="/course-sti" className="footer-card">
                  <span className="footer-card__icon-box" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="9" y1="17" x2="15" y2="11" />
                      <circle cx="10" cy="12" r="1" fill="currentColor" />
                      <circle cx="14" cy="16" r="1" fill="currentColor" />
                    </svg>
                  </span>
                  <span className="footer-card__label">Sales Tax Inspector (STI)</span>
                  <ArrowIcon />
                </Link>
                <Link to="/course-aso" className="footer-card">
                  <span className="footer-card__icon-box" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 6.5l8-3.5 8 3.5-8 3.5-8-3.5z" />
                      <path d="M4 11.5l8 3.5 8-3.5" />
                      <path d="M4 16.5l8 3.5 8-3.5" />
                    </svg>
                  </span>
                  <span className="footer-card__label">ASO Mains Examination</span>
                  <ArrowIcon />
                </Link>
                <Link to="/course-saralseva" className="footer-card">
                  <span className="footer-card__icon-box" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
                      <path d="M9 12h6M9 16h4" />
                    </svg>
                  </span>
                  <span className="footer-card__label">Saralseva Direct Recruitment</span>
                  <ArrowIcon />
                </Link>
                <Link to="/course-talathi" className="footer-card">
                  <span className="footer-card__icon-box" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22v-9" />
                      <path d="M12 13a6 6 0 0 1-6-6c3.5 0 6 2.5 6 6z" />
                      <path d="M12 13a6 6 0 0 0 6-6c-3.5 0-6 2.5-6 6z" />
                    </svg>
                  </span>
                  <span className="footer-card__label">Talathi Bharti Exam</span>
                  <ArrowIcon />
                </Link>
              </div>
            </div>

            <div className="footer__nav-col">
              <h4 className="footer__heading footer__heading--cards">Institutional</h4>
              <div className="footer-nav-cards">
                <Link to="/about#pedagogy" className="footer-card">
                  <span className="footer-card__icon-box" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                      <path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5" />
                    </svg>
                  </span>
                  <span className="footer-card__label">15-Day Mentorship</span>
                  <ArrowIcon />
                </Link>
                <Link to="/about" className="footer-card">
                  <span className="footer-card__icon-box" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 21h18M5 21V10l7-6 7 6v11M9 21v-4a3 3 0 0 1 6 0v4" />
                    </svg>
                  </span>
                  <span className="footer-card__label">About Lakshya Academy</span>
                  <ArrowIcon />
                </Link>
                <Link to="/about#faculty" className="footer-card">
                  <span className="footer-card__icon-box" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="7" r="4" />
                      <path d="M5.5 21a6.5 6.5 0 0 1 13 0" />
                      <polyline points="10 15 12 17 14 15" />
                    </svg>
                  </span>
                  <span className="footer-card__label">Directors &amp; Faculty</span>
                  <ArrowIcon />
                </Link>
                <Link to="/success-stories" className="footer-card">
                  <span className="footer-card__icon-box" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 9H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2" />
                      <path d="M18 9h2a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-2" />
                      <path d="M4 3h16v6a8 8 0 0 1-16 0V3z" />
                      <path d="M12 15v4M8 21h8" />
                    </svg>
                  </span>
                  <span className="footer-card__label">Hall of Fame &amp; Results</span>
                  <ArrowIcon />
                </Link>
                <Link to="/gallery" className="footer-card">
                  <span className="footer-card__icon-box" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                      <circle cx="12" cy="13" r="4" />
                    </svg>
                  </span>
                  <span className="footer-card__label">Campus Photo Gallery</span>
                  <ArrowIcon />
                </Link>
                <Link to="/study-material" className="footer-card">
                  <span className="footer-card__icon-box" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                    </svg>
                  </span>
                  <span className="footer-card__label">Study Notes &amp; Syllabi</span>
                  <ArrowIcon />
                </Link>
                <Link to="/contact" className="footer-card">
                  <span className="footer-card__icon-box" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <span className="footer-card__label">Pandit Colony Location</span>
                  <ArrowIcon />
                </Link>
              </div>
            </div>

            <div className="footer__nav-col">
              <h4 className="footer__heading">Admissions Office</h4>
              <p className="footer__contact-line">
                <strong>Campus:</strong><br />
                2nd Floor, Bhaskar Android, Opp. Sindhusagar Academy, Near Lane No. 4, Pandit Colony, Nashik, 422002
              </p>
              <p className="footer__contact-line" style={{ marginTop: '0.85rem' }}>
                <strong>Telephone:</strong><br />
                <span className="footer__contact-phone">
                  <a href="tel:+917887878001" className="footer__phone-link" aria-label="Call +91 788 787 8001">📞 +91 788 787 8001</a>
                  <a href="https://wa.me/917887878001" target="_blank" rel="noopener noreferrer" className="footer__wa-link" aria-label="Chat on WhatsApp +91 788 787 8001" title="Chat on WhatsApp">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="#25D366" aria-hidden="true">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2ZM12.05 20.16C10.57 20.16 9.12 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.8 7.37 7.5 3.67 12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.16 12.05 20.16ZM16.57 14.39C16.32 14.27 15.11 13.67 14.88 13.59C14.66 13.5 14.49 13.46 14.33 13.71C14.16 13.95 13.69 14.51 13.55 14.67C13.4 14.83 13.26 14.85 13.01 14.73C12.76 14.6 11.96 14.34 11.01 13.49C10.27 12.83 9.77 12.01 9.63 11.76C9.48 11.51 9.61 11.38 9.74 11.25C9.85 11.14 9.99 10.96 10.11 10.82C10.23 10.68 10.28 10.57 10.36 10.41C10.44 10.24 10.4 10.1 10.34 9.97C10.28 9.85 9.78 8.63 9.58 8.13C9.37 7.64 9.17 7.71 9.02 7.7C8.87 7.7 8.71 7.7 8.54 7.7C8.38 7.7 8.11 7.76 7.88 8.01C7.66 8.25 7.03 8.84 7.03 10.04C7.03 11.24 7.91 12.39 8.03 12.55C8.15 12.72 9.75 15.19 12.21 16.25C12.8 16.5 13.25 16.65 13.61 16.77C14.2 16.96 14.74 16.93 15.17 16.87C15.65 16.8 16.64 16.27 16.85 15.69C17.05 15.11 17.05 14.62 16.99 14.51C16.93 14.41 16.82 14.51 16.57 14.39Z" />
                    </svg>
                  </a>
                </span>
              </p>
              <p className="footer__contact-line" style={{ marginTop: '0.85rem' }}>
                <strong>Email Office:</strong><br />
                <a href="mailto:lakshyacareeracademynashik@gmail.com">lakshyacareeracademynashik@gmail.com</a>
              </p>
            </div>
          </div>

          <div className="footer__bottom">
            <p className="footer__bottom-text">
              <span>&copy; 2026 The Lakshya Career Academy. All Rights Reserved.</span>
              <span className="footer__bottom-divider" aria-hidden="true">|</span>
              <span className="footer__credit">
                Designed &amp; Developed by{' '}
                <a
                  href="https://www.thebootstack.io/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__credit-link"
                >
                  Bootstack
                </a>
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
