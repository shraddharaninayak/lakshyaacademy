import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { COURSE_LINKS, CLASS_MATERIAL_LINKS, STUDY_MATERIAL_LINKS } from '../../data/navigation';
import { useLanguage } from '../../context/LanguageContext';
import { useUI } from '../../context/UIContext';

export default function Navbar() {
  const { pathname } = useLocation();
  const { lang, setLanguage } = useLanguage();
  const { openMobileMenu } = useUI();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // 'courses' | 'class' | 'study' | null
  const navRef = useRef(null);

  const normalizedPath = pathname.replace(/\.html$/, '') || '/';
  const isHome = normalizedPath === '/' || normalizedPath === '/index';
  const isCourseRoute = normalizedPath === '/courses' || normalizedPath.startsWith('/course-');
  const isClassMaterialRoute = ['/class-material', '/class-notes', '/class-magazine', '/test-series'].includes(normalizedPath);
  const isStudyMaterialRoute = normalizedPath === '/study-material' || normalizedPath === '/course-upsc';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenDropdown(null);
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleCoursesClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setOpenDropdown((prev) => (prev === 'courses' ? null : 'courses'));
  };

  const handleSecondaryDropdownClick = (key, e) => {
    const isTouchOrSmall = typeof window !== 'undefined' && window.matchMedia('(hover: none), (max-width: 1024px)').matches;
    if (isTouchOrSmall && openDropdown !== key) {
      e.preventDefault();
      setOpenDropdown(key);
    } else {
      setOpenDropdown(null);
    }
  };

  const innerContent = (
    <div className="header__main-inner" ref={navRef}>
      <div className="header__logo">
        <Link to="/" className="logo">
          <img
            src="/assets/img/logo.png"
            alt="Lakshya Career Academy Nashik"
            className="logo__img"
            width="600"
            height="209"
            decoding="async"
          />
        </Link>
      </div>

      {/* Desktop Primary Nav Links */}
      <nav className="header__nav" aria-label="Main Navigation">
        <ul className="nav-list">
          <li className="nav-item">
            <Link to="/" className={`nav-link-subtle${isHome ? ' active' : ''}`}>Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className={`nav-link-subtle${normalizedPath === '/about' ? ' active' : ''}`}>About Us</Link>
          </li>
          <li className={`nav-item has-dropdown${openDropdown === 'courses' ? ' is-active' : ''}`}>
            <a
              href="#courses-menu"
              onClick={handleCoursesClick}
              className={`nav-link-subtle${isCourseRoute ? ' active' : ''}`}
              role="button"
              aria-haspopup="true"
              aria-expanded={openDropdown === 'courses'}
            >
              Courses <span className="nav-arrow">∨</span>
            </a>
            <ul className="nav-dropdown">
              {COURSE_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="dropdown-link" onClick={() => setOpenDropdown(null)}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
          <li className={`nav-item has-dropdown${openDropdown === 'class' ? ' is-active' : ''}`}>
            <Link
              to="/class-material"
              onClick={(e) => handleSecondaryDropdownClick('class', e)}
              className={`nav-link-subtle${isClassMaterialRoute ? ' active' : ''}`}
              aria-haspopup="true"
              aria-expanded={openDropdown === 'class'}
            >
              Class Material <span className="nav-arrow">∨</span>
            </Link>
            <ul className="nav-dropdown">
              {CLASS_MATERIAL_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="dropdown-link" onClick={() => setOpenDropdown(null)}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
          <li className={`nav-item has-dropdown${openDropdown === 'study' ? ' is-active' : ''}`}>
            <Link
              to="/study-material"
              onClick={(e) => handleSecondaryDropdownClick('study', e)}
              className={`nav-link-subtle${isStudyMaterialRoute ? ' active' : ''}`}
              aria-haspopup="true"
              aria-expanded={openDropdown === 'study'}
            >
              Study Material <span className="nav-arrow">∨</span>
            </Link>
            <ul className="nav-dropdown">
              {STUDY_MATERIAL_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="dropdown-link" onClick={() => setOpenDropdown(null)}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
          <li className="nav-item">
            <Link to="/success-stories" className={`nav-link-subtle${normalizedPath === '/success-stories' ? ' active' : ''}`}>Success Stories</Link>
          </li>
          <li className="nav-item">
            <Link to="/gallery" className={`nav-link-subtle${normalizedPath === '/gallery' ? ' active' : ''}`}>Gallery</Link>
          </li>
          <li className="nav-item">
            <Link to="/contact" className={`nav-link-subtle${normalizedPath === '/contact' ? ' active' : ''}`}>Contact Us</Link>
          </li>
        </ul>
      </nav>

      {/* Header Actions */}
      <div className="header__actions">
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
        <Link to="/#admission-guidance" className="btn btn--tiny btn--burgundy">
          <span className="btn__txt"><span className="btn__txt-inner" data-txt="Get Admission Guidance">Get Admission Guidance</span></span>
        </Link>
        <button
          type="button"
          className="menu-trigger"
          data-menu-target="main"
          aria-label="Open Directory Menu"
          style={{ marginLeft: isHome ? '0.75rem' : '0.5rem' }}
          onClick={openMobileMenu}
        >
          <span className="menu-trigger__line" />
          <span className="menu-trigger__line" />
        </button>
      </div>
    </div>
  );

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}`}>
      {isHome ? (
        <div className="header__main bg-colorway-beige">{innerContent}</div>
      ) : (
        innerContent
      )}
    </header>
  );
}
