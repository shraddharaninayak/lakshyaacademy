import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { COURSE_LINKS, CLASS_MATERIAL_LINKS, STUDY_MATERIAL_LINKS } from '../../data/navigation';
import { useLanguage } from '../../context/LanguageContext';
import { useUI } from '../../context/UIContext';

export default function MobileDrawer() {
  const { pathname } = useLocation();
  const { lang, setLanguage } = useLanguage();
  const { isMobileMenuOpen, closeMobileMenu } = useUI();
  const [coursesCollapsed, setCoursesCollapsed] = useState(false);

  const normalizedPath = pathname.replace(/\.html$/, '') || '/';
  const isHome = normalizedPath === '/' || normalizedPath === '/index';

  const activeStyle = (match) => (match ? { color: 'var(--color-gold)' } : undefined);

  return (
    <>
      <div
        className={`main-menu__overlay${isMobileMenuOpen ? ' is-active' : ''}`}
        onClick={closeMobileMenu}
      />
      <nav
        className={`main-menu${isMobileMenuOpen ? ' is-active' : ''}`}
        data-menu="main"
        aria-label="Mobile Academy Directory"
      >
        <div className="main-menu__inner">
          <div className="main-menu__close-bar">
            <span className="txt-uppercase-cap" style={{ color: 'var(--color-gold)' }}>Academy Directory</span>
            <button
              type="button"
              className="main-menu__close-btn"
              data-menu-close=""
              aria-label="Close menu"
              onClick={closeMobileMenu}
            >
              &times;
            </button>
          </div>

          <div className="drawer-lang-selector">
            <span className="drawer-lang-label">भाषा निवडा / Language</span>
            <div className="lang-selector" role="group" aria-label="Select Language">
              <button
                type="button"
                className={`lang-pill${lang === 'en' ? ' is-active' : ''}`}
                data-lang="en"
                aria-label="English"
                aria-pressed={lang === 'en'}
                onClick={() => setLanguage('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={`lang-pill${lang === 'mr' ? ' is-active' : ''}`}
                data-lang="mr"
                aria-label="मराठी"
                aria-pressed={lang === 'mr'}
                onClick={() => setLanguage('mr')}
              >
                मराठी
              </button>
            </div>
          </div>

          <ul className="main-menu__items">
            <li>
              <Link to="/" className="menu-item-link" style={activeStyle(isHome)} onClick={closeMobileMenu}>
                <span>01. Home</span> <span>→</span>
              </Link>
            </li>
            <li>
              <Link to="/about" className="menu-item-link" style={activeStyle(normalizedPath === '/about')} onClick={closeMobileMenu}>
                <span>02. About Us</span> <span>→</span>
              </Link>
            </li>
            <li>
              <a
                href="#mobile-courses"
                className={`menu-item-link menu-item-link--courses${coursesCollapsed ? ' is-collapsed' : ''}`}
                role="button"
                aria-expanded={!coursesCollapsed}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setCoursesCollapsed((prev) => !prev);
                }}
              >
                <span>03. Courses</span> <span className="drawer-arrow">∨</span>
              </a>
            </li>
            <li className={`main-menu__subitems${coursesCollapsed ? ' is-collapsed' : ''}`}>
              {COURSE_LINKS.map((item) => (
                <Link key={item.to} to={item.to} className="main-menu__sublink" onClick={closeMobileMenu}>
                  • {item.label}
                </Link>
              ))}
            </li>
            <li>
              <Link
                to="/class-material"
                className="menu-item-link"
                style={activeStyle(['/class-material', '/class-notes', '/class-magazine', '/test-series'].includes(normalizedPath))}
                onClick={closeMobileMenu}
              >
                <span>04. Class Material</span> <span>→</span>
              </Link>
            </li>
            <li className="main-menu__subitems">
              {CLASS_MATERIAL_LINKS.map((item) => (
                <Link key={item.to} to={item.to} className="main-menu__sublink" onClick={closeMobileMenu}>
                  • {item.label}
                </Link>
              ))}
            </li>
            <li>
              <Link
                to="/study-material"
                className="menu-item-link"
                style={activeStyle(normalizedPath === '/study-material' || normalizedPath === '/course-upsc')}
                onClick={closeMobileMenu}
              >
                <span>05. Study Material</span> <span>→</span>
              </Link>
            </li>
            <li className="main-menu__subitems">
              {STUDY_MATERIAL_LINKS.map((item) => (
                <Link key={item.to} to={item.to} className="main-menu__sublink" onClick={closeMobileMenu}>
                  • {item.label}
                </Link>
              ))}
            </li>
            <li>
              <Link to="/success-stories" className="menu-item-link" style={activeStyle(normalizedPath === '/success-stories')} onClick={closeMobileMenu}>
                <span>06. Success Stories</span> <span>→</span>
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="menu-item-link" style={activeStyle(normalizedPath === '/gallery')} onClick={closeMobileMenu}>
                <span>07. Gallery</span> <span>→</span>
              </Link>
            </li>
            <li>
              <Link to="/contact" className="menu-item-link" style={activeStyle(normalizedPath === '/contact')} onClick={closeMobileMenu}>
                <span>08. Contact Us</span> <span>→</span>
              </Link>
            </li>
          </ul>

          <div className="drawer-contact-bar">
            <span className="drawer-contact-title">Direct Helpline &amp; WhatsApp</span>
            <div className="drawer-contact-links">
              <a href="tel:+917887878001" className="drawer-contact-btn drawer-contact-btn--tel" aria-label="Call Admissions 7887878001">
                📞 7887878001
              </a>
              <a
                href="https://wa.me/917887878001?text=Hello%20Lakshya%20Career%20Academy%2C%20I%20would%20like%20to%20know%20more%20about%20your%20courses."
                target="_blank"
                rel="noopener noreferrer"
                className="drawer-contact-btn drawer-contact-btn--wa"
                aria-label="Chat on WhatsApp"
              >
                💬 WhatsApp
              </a>
            </div>
          </div>

          <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
            <Link to="/#admission-guidance" className="btn btn--regular btn--gold btn--full" onClick={closeMobileMenu}>
              <span className="btn__txt"><span className="btn__txt-inner" data-txt="Get Admission Guidance">Get Admission Guidance</span></span>
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
