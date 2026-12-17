import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import '../styles/study-material.css';
import MainLayout from '../layouts/MainLayout';
import { CourseConsultationSection } from '../components/sections/CourseConsultationSection';
import { useLanguage } from '../context/LanguageContext';

const CATEGORY_MAP = {
  'school-books': 'school-books',
  'schoolbooks': 'school-books',
  'school': 'school-books',
  'ncert': 'ncert',
  'yojna': 'yojna',
  'yojana': 'yojna',
  'kurukshetra': 'kurukshetra',
  'lok-rajya': 'lok-rajya',
  'lokrajya': 'lok-rajya',
  'pyq': 'pyq',
  'pyqs': 'pyq',
  'previous-year-question-papers': 'pyq',
  'syllabus': 'syllabus'
};

const SYLLABUS_CARDS = [
  {
    "badge": "State Services",
    "title": "MPSC Rajyaseva Preliminary Examination Syllabus",
    "desc": "Bilingual official syllabus covering General Studies Paper I (200 Marks, 100 Questions) and CSAT Paper II (200 Marks, 80 Questions) across Current Events, History, Geography, Polity, Economy, Environment, and General Science.",
    "pdfEn": "/syllabus/2026-04-16-0_43329118462858096.pdf",
    "pdfMr": "/syllabus/2026-04-16-0_43329118462858096.pdf",
    "bilingual": true
  },
  {
    "badge": "Combine Group B & C",
    "title": "MPSC Combine Group B & C (Prelims & Mains) Syllabus",
    "desc": "Topicwise syllabus for Maharashtra Non-Gazetted Combined Prelims (100 Marks, 100 Qs) and separate Group B & Group C Mains Examinations (400 Marks across Paper 1 Marathi/English & Paper 2 GS/Aptitude), plus PSI Physical & Interview details.",
    "pdfEn": "/syllabus/Combine_Group_B_C_English.pdf",
    "pdfMr": "/syllabus/2026-06-17-0.44948092441341014.pdf",
    "bilingual": false
  },
  {
    "badge": "Combine Group B",
    "title": "Maharashtra Group-B (Non-Gazetted) Examination Scheme",
    "desc": "Official revised Group-B examination scheme (Oct 2024) for ASO, STI, PSI, and Sub-Registrar Grade-1 covering pay scales, age limits, PSI physical standards (100M) & interview (40M), negative marking (1/4th), and merit rules.",
    "pdfEn": "/syllabus/Group_B_Scheme_English.pdf",
    "pdfMr": "/syllabus/2026-06-17-0.2671305968090084.pdf",
    "bilingual": false
  },
  {
    "badge": "Combine Group C",
    "title": "Maharashtra Group-C Services Examination Scheme",
    "desc": "Official revised Group-C scheme (May 2026) covering Industry Inspector, Excise SI, Technical Assistant, Tax Assistant, Clerk-Typist, and AMVI with Prelims (100M), Mains (400M / AMVI 300M), typing & physical criteria, and merit process.",
    "pdfEn": "/syllabus/Group_C_Scheme_English.pdf",
    "pdfMr": "/syllabus/2026-06-17-0.9373033867365388.pdf",
    "bilingual": false
  }
];

export default function StudyMaterial() {
  const { lang } = useLanguage();
  const { hash, search } = useLocation();
  const [modalCard, setModalCard] = useState(null);
  const closeBtnRef = useRef(null);

  const rawHash = (hash || '').replace(/^#/, '').toLowerCase().trim();
  const paramCat = new URLSearchParams(search || '').get('category')?.toLowerCase().trim() || '';
  const activeCategory = CATEGORY_MAP[rawHash] || CATEGORY_MAP[paramCat] || 'school-books';

  useEffect(() => {
    setModalCard(null);
    if (hash) {
      const el = document.getElementById(activeCategory) || document.getElementById('study-content-top');
      if (el) {
        setTimeout(() => {
          const top = Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - 90);
          window.scrollTo({ top, behavior: 'smooth' });
        }, 80);
      }
    }
  }, [activeCategory, hash]);

  useEffect(() => {
    document.body.style.overflow = modalCard ? 'hidden' : '';
    if (modalCard && closeBtnRef.current) closeBtnRef.current.focus();
    const onKey = (e) => {
      if (e.key === 'Escape' && modalCard) setModalCard(null);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [modalCard]);

  const missingNote = modalCard
    ? (!modalCard.pdfEn || !modalCard.pdfMr
        ? `Note: The ${!modalCard.pdfEn ? 'English' : 'मराठी'} version of this syllabus PDF is not available in the archive. Please select ${modalCard.pdfEn ? 'English' : 'मराठी'} to open the official PDF in a new tab.`
        : modalCard.bilingual
          ? 'This official syllabus PDF includes both English and Marathi content side-by-side in a single document.'
          : 'Both English and मराठी PDF documents are available. Select your preferred language above to open it in a new browser tab.')
    : '';

  return (
    <MainLayout bodyClassOverride="study-page study-archives-page">
      <section className="section-flagship-banner">
        <div className="flagship-banner flagship-banner--study-archives" data-parallax="">
          <picture className="flagship-banner__img flagship-banner__img--study-archives">
            <img className="img-full flagship-banner__img-study-archives" src="/assets/img/study-archives-hero.png" alt="Lakshya Career Academy Reference Repository - MPSC and UPSC Study Notes, Indian Polity, Economy, and Syllabus Archives" fetchPriority="high" width="1024" height="438" decoding="async" />
          </picture>
          <div className="flagship-banner__overlay" />
          <span className="flagship-banner__header-txt">
            <span className="pulse-indicator" style={{"marginRight": "6px"}} />
 Reference Repository • Study Material & Syllabi 
          </span>
          <div className="flagship-banner__content txt-colorway-light">
            <h1 className="flagship-banner__title">
              <span data-fit-txt="">STUDY ARCHIVES</span>
            </h1>
          </div>
          <div className="flagship-banner__txt">
            <p className="flagship-banner__txt-col">
School Books & NCERT Digests
              <br />
Official Syllabi & Exam Patterns 
            </p>
            <p className="flagship-banner__txt-col">
12-Year PYQ Topic Banks
              <br />
Lokrajya, Yojana & Kurukshetra 
            </p>
          </div>
        </div>
      </section>

      <section className="section-pillars pv-large bg-colorway-dark-beige" id="study-content-top" style={{"scrollMarginTop": "100px"}}>
        <div className="section section--large">
          <div className="section-header" style={{"textAlign": "center", "marginBottom": "2.5rem"}}>
            <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Reference Repository</span>
            <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem"}}>Study Material & Examination Blueprint Archives</h2>
            <p className="lead" style={{"maxWidth": "720px", "margin": "0.75rem auto 0", "fontSize": "1rem", "color": "var(--color-text-muted)"}}>Access standard textbooks, NCERT summaries, official government periodicals, previous question papers, and comprehensive examination patterns. </p>
          </div>
          <div className="material-section-block is-active" id="school-books" style={{"scrollMarginTop": "110px", "marginBottom": "4rem"}} data-block-id="school-books">
            <div style={{"borderLeft": "4px solid var(--color-gold)", "paddingLeft": "1.25rem", "marginBottom": "2rem"}}>
              <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>
                <span data-txt="Section 01">Section 01</span>
              </span>
              <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.25rem"}}>
                <span data-txt="School Books (State Board)">School Books (State Board)</span>
              </h2>
              <p style={{"color": "var(--color-text-secondary)", "fontSize": "1rem", "marginTop": "0.5rem", "maxWidth": "800px", "lineHeight": "1.6"}}>
                <span data-txt="Comprehensive foundational compilations from Maharashtra State Board school textbooks covering History, Geography, Civics, and General Science for competitive examinations.">Comprehensive foundational compilations from Maharashtra State Board school textbooks covering History, Geography, Civics, and General Science for competitive examinations.</span>
              </p>
            </div>
            <div className="school-books-grid">
              <article className="school-book-card">
                <div className="school-book-card-top">
                  <span className="school-book-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="State Board">State Board</span>
                  </span>
                  <svg className="school-book-corner-illust" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  </svg>
                </div>
                <h3 className="school-book-title">
                  <span data-txt="School Books Part 1">School Books Part 1</span>
                </h3>
                <div className="school-book-title-bar" />
                <p className="school-book-desc">
                  <span data-txt="Comprehensive foundational compilations from Maharashtra State Board school textbooks covering History, Geography, Civics, and General Science.">Comprehensive foundational compilations from Maharashtra State Board school textbooks covering History, Geography, Civics, and General Science.</span>
                </p>
                <div className="school-book-books-showcase">
                  <div className="school-book-col">
                    <a href="/assets/pdf/School%20Books%20Part1%20English.pdf" target="_blank" rel="noopener noreferrer" className="school-book-cover-link" title="Open School Books Part 1 English Edition PDF" aria-label="Open School Books Part 1 English Edition PDF">
                      <img src="/assets/img/study-material/school-books-p1-en.png" alt="School Books Part 1 English Edition" className="school-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="school-book-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                  <div className="school-book-col">
                    <a href="/assets/pdf/School%20Books%20Part%201%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="school-book-cover-link" title="Open School Books Part 1 Marathi Edition PDF" aria-label="Open School Books Part 1 Marathi Edition PDF">
                      <img src="/assets/img/study-material/school-books-p1-mr.png" alt="School Books Part 1 Marathi Edition" className="school-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="school-book-edition-pill">
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="school-book-actions">
                  <a href="/assets/pdf/School%20Books%20Part1%20English.pdf" target="_blank" rel="noopener noreferrer" className="school-book-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View English PDF">View English PDF</span>
                  </a>
                  <a href="/assets/pdf/School%20Books%20Part%201%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="school-book-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View Marathi PDF">View Marathi PDF</span>
                  </a>
                </div>
              </article>
              <article className="school-book-card">
                <div className="school-book-card-top">
                  <span className="school-book-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="State Board">State Board</span>
                  </span>
                  <svg className="school-book-corner-illust" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  </svg>
                </div>
                <h3 className="school-book-title">
                  <span data-txt="School Books Part 2">School Books Part 2</span>
                </h3>
                <div className="school-book-title-bar" />
                <p className="school-book-desc">
                  <span data-txt="Advanced higher secondary compilations from Maharashtra State Board school textbooks focusing on General Science, state administration, and applied concepts.">Advanced higher secondary compilations from Maharashtra State Board school textbooks focusing on General Science, state administration, and applied concepts.</span>
                </p>
                <div className="school-book-books-showcase">
                  <div className="school-book-col">
                    <a href="/assets/pdf/School%20Books%20Part2%20English.pdf" target="_blank" rel="noopener noreferrer" className="school-book-cover-link" title="Open School Books Part 2 English Edition PDF" aria-label="Open School Books Part 2 English Edition PDF">
                      <img src="/assets/img/study-material/school-books-p2-en.png" alt="School Books Part 2 English Edition" className="school-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="school-book-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                  <div className="school-book-col">
                    <a href="/assets/pdf/School%20Books%20Part2%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="school-book-cover-link" title="Open School Books Part 2 Marathi Edition PDF" aria-label="Open School Books Part 2 Marathi Edition PDF">
                      <img src="/assets/img/study-material/school-books-p2-mr.png" alt="School Books Part 2 Marathi Edition" className="school-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="school-book-edition-pill">
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="school-book-actions">
                  <a href="/assets/pdf/School%20Books%20Part2%20English.pdf" target="_blank" rel="noopener noreferrer" className="school-book-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View English PDF">View English PDF</span>
                  </a>
                  <a href="/assets/pdf/School%20Books%20Part2%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="school-book-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View Marathi PDF">View Marathi PDF</span>
                  </a>
                </div>
              </article>
              <article className="school-book-card">
                <div className="school-book-card-top">
                  <span className="school-book-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="State Board">State Board</span>
                  </span>
                  <svg className="school-book-corner-illust" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 14 14" />
                  </svg>
                </div>
                <h3 className="school-book-title">
                  <span data-txt="Ancient and Medieval History">Ancient and Medieval History</span>
                </h3>
                <div className="school-book-title-bar" />
                <p className="school-book-desc">
                  <span data-txt="Study resources covering ancient and medieval Indian history, including major dynasties, empires, kingdoms, historical events, rulers, administration, and important developments.">Study resources covering ancient and medieval Indian history, including major dynasties, empires, kingdoms, historical events, rulers, administration, and important developments.</span>
                </p>
                <div className="school-book-books-showcase">
                  <div className="school-book-col">
                    <a href="/assets/pdf/Ancient%20And%20Medieval%20English.pdf" target="_blank" rel="noopener noreferrer" className="school-book-cover-link" title="Open Ancient and Medieval History English Edition PDF" aria-label="Open Ancient and Medieval History English Edition PDF">
                      <img src="/assets/img/study-material/ancient-history-en.png" alt="Ancient and Medieval History English Edition" className="school-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="school-book-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                  <div className="school-book-col">
                    <a href="/assets/pdf/Ancient%20And%20Medieval%20marathi.pdf" target="_blank" rel="noopener noreferrer" className="school-book-cover-link" title="Open Ancient and Medieval History Marathi Edition PDF" aria-label="Open Ancient and Medieval History Marathi Edition PDF">
                      <img src="/assets/img/study-material/ancient-history-mr.png" alt="Ancient and Medieval History Marathi Edition" className="school-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="school-book-edition-pill">
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="school-book-actions">
                  <a href="/assets/pdf/Ancient%20And%20Medieval%20English.pdf" target="_blank" rel="noopener noreferrer" className="school-book-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View English PDF">View English PDF</span>
                  </a>
                  <a href="/assets/pdf/Ancient%20And%20Medieval%20marathi.pdf" target="_blank" rel="noopener noreferrer" className="school-book-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View Marathi PDF">View Marathi PDF</span>
                  </a>
                </div>
              </article>
              <article className="school-book-card">
                <div className="school-book-card-top">
                  <span className="school-book-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="State Board">State Board</span>
                  </span>
                  <svg className="school-book-corner-illust" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                </div>
                <h3 className="school-book-title">
                  <span data-txt="Art and Culture">Art and Culture</span>
                </h3>
                <div className="school-book-title-bar" />
                <p className="school-book-desc">
                  <span data-txt="Study resources covering Indian art and culture, including architecture, paintings, sculpture, classical dances, music, literature, festivals, traditions, and cultural heritage.">Study resources covering Indian art and culture, including architecture, paintings, sculpture, classical dances, music, literature, festivals, traditions, and cultural heritage.</span>
                </p>
                <div className="school-book-books-showcase" style={{"gridTemplateColumns": "1fr", "maxWidth": "175px", "margin": "auto auto 1.35rem"}}>
                  <div className="school-book-col">
                    <a href="/assets/pdf/Art%20and%20Culture%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="school-book-cover-link" title="Open Art and Culture Marathi Edition PDF" aria-label="Open Art and Culture Marathi Edition PDF">
                      <img src="/assets/img/study-material/art-culture-mr.png" alt="Art and Culture Marathi Edition" className="school-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="school-book-edition-pill">
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="school-book-actions" style={{"gridTemplateColumns": "1fr"}}>
                  <a href="/assets/pdf/Art%20and%20Culture%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="school-book-pill-btn" style={{"width": "100%"}}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View Marathi PDF">View Marathi PDF</span>
                  </a>
                </div>
              </article>
            </div>
            <div className="school-books-app-promo" role="region" aria-label="Lakshya Career Academy Mobile App">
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
                  <span data-txt="Access Lakshya Academy learning resources through our mobile app.">Access Lakshya Academy learning resources through our mobile app.</span>
                </p>
                <div className="app-promo__cta-row">
                  <a href="https://play.google.com/store/apps/details?id=com.fzgiut.amgdvl" target="_blank" rel="noopener noreferrer" className="app-promo__btn" title="Download Lakshya Academy App on Google Play">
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
                      <img src="/assets/img/logo.png" alt="Lakshya Career Academy" className="app-device-card__logo" loading="lazy" width="600" height="209" decoding="async" />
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
                    <span className="app-device-chip">MPSC & UPSC</span>
                    <span className="app-device-chip">Notes & PYQs</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={`material-section-block${activeCategory === "ncert" ? " is-active" : ""}`} id="ncert" style={{display: activeCategory === "ncert" ? "block" : "none", scrollMarginTop: "110px"}}>
            <div style={{"borderLeft": "4px solid var(--color-primary-burgundy)", "paddingLeft": "1.25rem", "marginBottom": "1.75rem"}}>
              <span className="txt-uppercase-cap" style={{"color": "var(--color-primary-burgundy)"}}>Section 02</span>
              <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.25rem"}}>NCERT</h2>
              <p style={{"color": "var(--color-text-secondary)", "fontSize": "1rem", "marginTop": "0.5rem", "maxWidth": "800px", "lineHeight": "1.6"}}>Fundamental conceptual modules curated from NCERT Class 6th to 12th for Indian Polity, Physical Geography, Environment, and Modern History. </p>
            </div>
            <div className="grid grid-3" style={{"gap": "2rem"}}>
              <article className="ncert-card">
                <div className="ncert-card-top">
                  <span className="ncert-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="Core Foundation">Core Foundation</span>
                  </span>
                  <img src="/assets/img/study-material/ncert-illust-parliament.png" alt="" className="ncert-corner-illust" aria-hidden="true" loading="lazy" width="95" height="78" decoding="async" />
                </div>
                <h3 className="ncert-title">
NCERT
                  <br />
Political Science
                </h3>
                <div className="ncert-title-bar" />
                <p className="ncert-desc">Concise summaries of NCERT Class 9th-12th Political Theory, Indian Constitution at Work, and Indian Economic Development. </p>
                <div className="ncert-books-showcase">
                  <div className="ncert-book-col">
                    <a href="/assets/pdf/NCERT%20Political%20Science.pdf" target="_blank" rel="noopener noreferrer" className="ncert-book-cover-link" title="Open NCERT Political Science English Edition PDF" aria-label="Open NCERT Political Science English Edition PDF">
                      <img src="/assets/img/study-material/ncert-book-pol-en.png" alt="NCERT Political Science English Edition" className="ncert-book-img" loading="lazy" width="264" height="284" decoding="async" />
                    </a>
                    <div className="ncert-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                  <div className="ncert-book-col">
                    <a href="/assets/pdf/NCERT%20Political%20Science%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="ncert-book-cover-link" title="Open NCERT Political Science Marathi Edition PDF" aria-label="Open NCERT Political Science Marathi Edition PDF">
                      <img src="/assets/img/study-material/ncert-book-pol-mr.png" alt="NCERT Political Science Marathi Edition" className="ncert-book-img" loading="lazy" width="268" height="284" decoding="async" />
                    </a>
                    <div className="ncert-edition-pill">
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="ncert-actions">
                  <a href="/assets/pdf/NCERT%20Political%20Science.pdf" target="_blank" rel="noopener noreferrer" className="ncert-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View English PDF">View English PDF</span>
                  </a>
                  <a href="/assets/pdf/NCERT%20Political%20Science%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="ncert-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View Marathi PDF">View Marathi PDF</span>
                  </a>
                </div>
              </article>
              <article className="ncert-card">
                <div className="ncert-card-top">
                  <span className="ncert-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="Core Foundation">Core Foundation</span>
                  </span>
                  <img src="/assets/img/study-material/ncert-illust-mountains.png" alt="" className="ncert-corner-illust" aria-hidden="true" loading="lazy" width="122" height="90" decoding="async" />
                </div>
                <h3 className="ncert-title">
NCERT
                  <br />
Geography
                </h3>
                <div className="ncert-title-bar" />
                <p className="ncert-desc">Chapterwise digests from NCERT Class 11th Fundamentals of Physical Geography and Class 12th India People & Economy. </p>
                <div className="ncert-books-showcase">
                  <div className="ncert-book-col">
                    <a href="/assets/pdf/NCERT%20GEOGRAPHY%20English.pdf" target="_blank" rel="noopener noreferrer" className="ncert-book-cover-link" title="Open NCERT Geography English Edition PDF" aria-label="Open NCERT Geography English Edition PDF">
                      <img src="/assets/img/study-material/ncert-book-geo-en.png" alt="NCERT Geography English Edition" className="ncert-book-img" loading="lazy" width="268" height="284" decoding="async" />
                    </a>
                    <div className="ncert-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                  <div className="ncert-book-col">
                    <a href="/assets/pdf/NCERT%20Geography%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="ncert-book-cover-link" title="Open NCERT Geography Marathi Edition PDF" aria-label="Open NCERT Geography Marathi Edition PDF">
                      <img src="/assets/img/study-material/ncert-book-geo-mr.png" alt="NCERT Geography Marathi Edition" className="ncert-book-img" loading="lazy" width="268" height="284" decoding="async" />
                    </a>
                    <div className="ncert-edition-pill">
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="ncert-actions">
                  <a href="/assets/pdf/NCERT%20GEOGRAPHY%20English.pdf" target="_blank" rel="noopener noreferrer" className="ncert-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View English PDF">View English PDF</span>
                  </a>
                  <a href="/assets/pdf/NCERT%20Geography%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="ncert-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View Marathi PDF">View Marathi PDF</span>
                  </a>
                </div>
              </article>
              <article className="ncert-card">
                <div className="ncert-card-top">
                  <span className="ncert-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="Core Foundation">Core Foundation</span>
                  </span>
                  <img src="/assets/img/study-material/ncert-illust-globe.png" alt="" className="ncert-corner-illust" aria-hidden="true" loading="lazy" width="80" height="90" decoding="async" />
                </div>
                <h3 className="ncert-title">
NCERT
                  <br />
World History
                </h3>
                <div className="ncert-title-bar" />
                <p className="ncert-desc">Study material covering important events, historical developments, revolutions, and movements in world history. </p>
                <div className="ncert-books-showcase">
                  <div className="ncert-book-col">
                    <a href="/assets/pdf/World%20History%20English.pdf" target="_blank" rel="noopener noreferrer" className="ncert-book-cover-link" title="Open NCERT World History English Edition PDF" aria-label="Open NCERT World History English Edition PDF">
                      <img src="/assets/img/study-material/ncert-book-wh-en.png" alt="NCERT World History English Edition" className="ncert-book-img" loading="lazy" width="268" height="284" decoding="async" />
                    </a>
                    <div className="ncert-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                  <div className="ncert-book-col">
                    <a href="/assets/pdf/World%20History%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="ncert-book-cover-link" title="Open NCERT World History Marathi Edition PDF" aria-label="Open NCERT World History Marathi Edition PDF">
                      <img src="/assets/img/study-material/ncert-book-wh-mr.png" alt="NCERT World History Marathi Edition" className="ncert-book-img" loading="lazy" width="268" height="284" decoding="async" />
                    </a>
                    <div className="ncert-edition-pill">
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="ncert-actions">
                  <a href="/assets/pdf/World%20History%20English.pdf" target="_blank" rel="noopener noreferrer" className="ncert-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View English PDF">View English PDF</span>
                  </a>
                  <a href="/assets/pdf/World%20History%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="ncert-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View Marathi PDF">View Marathi PDF</span>
                  </a>
                </div>
              </article>
              <article className="ncert-card">
                <div className="ncert-card-top">
                  <span className="ncert-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="Core Foundation">Core Foundation</span>
                  </span>
                  <img src="/assets/img/study-material/ncert-illust-history.png" alt="" className="ncert-corner-illust" aria-hidden="true" loading="lazy" width="95" height="80" decoding="async" />
                </div>
                <h3 className="ncert-title">
NCERT
                  <br />
History
                </h3>
                <div className="ncert-title-bar" />
                <p className="ncert-desc">Comprehensive history study material covering important historical events, periods and developments. </p>
                <div className="ncert-books-showcase">
                  <div className="ncert-book-col">
                    <a href="/assets/pdf/NCERT%20History%20English.pdf" target="_blank" rel="noopener noreferrer" className="ncert-book-cover-link" title="Open NCERT History English Edition PDF" aria-label="Open NCERT History English Edition PDF">
                      <img src="/assets/img/study-material/ncert-book-hist-en.png" alt="NCERT History English Edition" className="ncert-book-img" loading="lazy" width="268" height="284" decoding="async" />
                    </a>
                    <div className="ncert-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                  <div className="ncert-book-col">
                    <a href="/assets/pdf/NCERT%20History%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="ncert-book-cover-link" title="Open NCERT History Marathi Edition PDF" aria-label="Open NCERT History Marathi Edition PDF">
                      <img src="/assets/img/study-material/ncert-book-hist-mr.png" alt="NCERT History Marathi Edition" className="ncert-book-img" loading="lazy" width="268" height="284" decoding="async" />
                    </a>
                    <div className="ncert-edition-pill">
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="ncert-actions">
                  <a href="/assets/pdf/NCERT%20History%20English.pdf" target="_blank" rel="noopener noreferrer" className="ncert-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View English PDF">View English PDF</span>
                  </a>
                  <a href="/assets/pdf/NCERT%20History%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="ncert-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View Marathi PDF">View Marathi PDF</span>
                  </a>
                </div>
              </article>
            </div>
            <div className="school-books-app-promo" role="region" aria-label="Lakshya Career Academy Mobile App">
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
                  <span data-txt="Access Lakshya Academy learning resources through our mobile app.">Access Lakshya Academy learning resources through our mobile app.</span>
                </p>
                <div className="app-promo__cta-row">
                  <a href="https://play.google.com/store/apps/details?id=com.fzgiut.amgdvl" target="_blank" rel="noopener noreferrer" className="app-promo__btn" title="Download Lakshya Academy App on Google Play">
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
                      <img src="/assets/img/logo.png" alt="Lakshya Career Academy" className="app-device-card__logo" loading="lazy" width="600" height="209" decoding="async" />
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
                    <span className="app-device-chip">MPSC & UPSC</span>
                    <span className="app-device-chip">Notes & PYQs</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={`material-section-block${activeCategory === "yojna" ? " is-active" : ""}`} id="yojna" style={{display: activeCategory === "yojna" ? "block" : "none", scrollMarginTop: "110px"}}>
            <div style={{"borderLeft": "4px solid var(--color-gold)", "paddingLeft": "1.25rem", "marginBottom": "1.75rem"}}>
              <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Section 03</span>
              <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.25rem"}}>Yojna (योजना)</h2>
              <p style={{"color": "var(--color-text-secondary)", "fontSize": "1rem", "marginTop": "0.5rem", "maxWidth": "800px", "lineHeight": "1.6"}}>
Monthly theme-based compilations of Government of India's 
                <em>Yojana</em>
 magazine focusing on socioeconomic development, infrastructure, tribal welfare, industrial policy, and fiscal planning for Mains GS papers. 
              </p>
            </div>
            <div className="grid grid-3" style={{"gap": "2rem"}}>
              <article className="card-bespoke" style={{"padding": "2rem", "background": "#fff", "display": "flex", "flexDirection": "column"}}>
                <span style={{"background": "var(--color-gold)", "color": "var(--color-slate)", "fontSize": "0.75rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "width": "fit-content", "marginBottom": "1rem"}}>Govt of India </span>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.5rem"}}>Yojana Monthly Theme Compendiums</h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem"}}>Key article summaries, government committee recommendations, and statistical data points compiled for Mains General Studies and Essay papers. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
                  <span style={{"fontSize": "0.8rem", "color": "var(--color-text-secondary)"}}>Monthly Compendium</span>
                  <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Academy%2C%20please%20share%20Yojana%20special%20issues." target="_blank" className="btn btn--small btn--gold">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Get Yojana">Get Yojana</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "2rem", "background": "#fff", "display": "flex", "flexDirection": "column"}}>
                <span style={{"background": "var(--color-gold)", "color": "var(--color-slate)", "fontSize": "0.75rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "width": "fit-content", "marginBottom": "1rem"}}>Infrastructure & Energy </span>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.5rem"}}>Yojana Special Issue: Sustainable Energy & Infrastructure</h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem"}}>Digest covering India's renewable energy transition, PM Gati Shakti National Master Plan, and urban infrastructure developments. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
                  <span style={{"fontSize": "0.8rem", "color": "var(--color-text-secondary)"}}>Special Edition</span>
                  <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Academy%2C%20please%20share%20Yojana%20Infrastructure%20issue." target="_blank" className="btn btn--small btn--gold">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Get Yojana">Get Yojana</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "2rem", "background": "#fff", "display": "flex", "flexDirection": "column"}}>
                <span style={{"background": "#E2E8F0", "color": "var(--color-slate)", "fontSize": "0.75rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "width": "fit-content", "marginBottom": "1rem"}}>Annual Archive </span>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.5rem"}}>Yojana 12-Month Master Synthesis</h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem"}}>Yearly compilation of all 12 Yojana editions synthesized into a single topic-wise reference book. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
                  <span style={{"fontSize": "0.8rem", "color": "var(--color-text-muted)", "fontWeight": "600"}}>Status: Coming Soon</span>
                  <span className="btn btn--small" style={{"background": "#EDF2F7", "color": "#718096", "cursor": "not-allowed", "padding": "0.4rem 0.8rem", "borderRadius": "4px", "fontSize": "0.8rem", "fontWeight": "600"}}>Coming Soon</span>
                </div>
              </article>
            </div>
            <div className="school-books-app-promo" role="region" aria-label="Lakshya Career Academy Mobile App">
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
                  <span data-txt="Access Lakshya Academy learning resources through our mobile app.">Access Lakshya Academy learning resources through our mobile app.</span>
                </p>
                <div className="app-promo__cta-row">
                  <a href="https://play.google.com/store/apps/details?id=com.fzgiut.amgdvl" target="_blank" rel="noopener noreferrer" className="app-promo__btn" title="Download Lakshya Academy App on Google Play">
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
                      <img src="/assets/img/logo.png" alt="Lakshya Career Academy" className="app-device-card__logo" loading="lazy" width="600" height="209" decoding="async" />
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
                    <span className="app-device-chip">MPSC & UPSC</span>
                    <span className="app-device-chip">Notes & PYQs</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={`material-section-block${activeCategory === "kurukshetra" ? " is-active" : ""}`} id="kurukshetra" style={{display: activeCategory === "kurukshetra" ? "block" : "none", scrollMarginTop: "110px"}}>
            <div style={{"borderLeft": "4px solid var(--color-slate)", "paddingLeft": "1.25rem", "marginBottom": "1.75rem"}}>
              <span className="txt-uppercase-cap" style={{"color": "var(--color-slate)"}}>Section 04</span>
              <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.25rem"}}>Kurukshetra (कुरुक्षेत्र)</h2>
              <p style={{"color": "var(--color-text-secondary)", "fontSize": "1rem", "marginTop": "0.5rem", "maxWidth": "800px", "lineHeight": "1.6"}}>Government of India's authoritative monthly publication on rural development, agriculture economics, panchayati raj institutions, water management, and rural technology. </p>
            </div>
            <div className="grid grid-3" style={{"gap": "2rem"}}>
              <article className="card-bespoke" style={{"padding": "2rem", "background": "#fff", "display": "flex", "flexDirection": "column"}}>
                <span style={{"background": "var(--color-slate)", "color": "#fff", "fontSize": "0.75rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "width": "fit-content", "marginBottom": "1rem"}}>Rural Development </span>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.5rem"}}>Kurukshetra Rural Economy & Agrarian Policy Digest</h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem"}}>In-depth articles on agricultural technology, irrigation projects, rural employment schemes (MGNREGA), and micro-finance institutions. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
                  <span style={{"fontSize": "0.8rem", "color": "var(--color-text-secondary)"}}>Rural Analysis</span>
                  <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Academy%2C%20please%20share%20Kurukshetra%20journal%20digests." target="_blank" className="btn btn--small btn--burgundy">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Get Kurukshetra">Get Kurukshetra</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "2rem", "background": "#fff", "display": "flex", "flexDirection": "column"}}>
                <span style={{"background": "var(--color-slate)", "color": "#fff", "fontSize": "0.75rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "width": "fit-content", "marginBottom": "1rem"}}>Panchayati Raj </span>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.5rem"}}>Panchayati Raj Governance & Digital Village Issue</h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem"}}>Analysis of 73rd Constitutional Amendment, decentralisation, Gram Sabha empowerment, and digital governance initiatives in rural India. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
                  <span style={{"fontSize": "0.8rem", "color": "var(--color-text-secondary)"}}>Governance Focus</span>
                  <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Academy%2C%20please%20share%20Kurukshetra%20Panchayati%20Raj%20issue." target="_blank" className="btn btn--small btn--burgundy">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Get Kurukshetra">Get Kurukshetra</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "2rem", "background": "#fff", "display": "flex", "flexDirection": "column"}}>
                <span style={{"background": "#E2E8F0", "color": "var(--color-slate)", "fontSize": "0.75rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "width": "fit-content", "marginBottom": "1rem"}}>Archive Bank </span>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.5rem"}}>Kurukshetra Agrarian Statistics Compendium</h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem"}}>Statistical data collection of agricultural yields, farm schemes, and rural survey reports. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
                  <span style={{"fontSize": "0.8rem", "color": "var(--color-text-muted)", "fontWeight": "600"}}>Status: Coming Soon</span>
                  <span className="btn btn--small" style={{"background": "#EDF2F7", "color": "#718096", "cursor": "not-allowed", "padding": "0.4rem 0.8rem", "borderRadius": "4px", "fontSize": "0.8rem", "fontWeight": "600"}}>Coming Soon</span>
                </div>
              </article>
            </div>
            <div className="school-books-app-promo" role="region" aria-label="Lakshya Career Academy Mobile App">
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
                  <span data-txt="Access Lakshya Academy learning resources through our mobile app.">Access Lakshya Academy learning resources through our mobile app.</span>
                </p>
                <div className="app-promo__cta-row">
                  <a href="https://play.google.com/store/apps/details?id=com.fzgiut.amgdvl" target="_blank" rel="noopener noreferrer" className="app-promo__btn" title="Download Lakshya Academy App on Google Play">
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
                      <img src="/assets/img/logo.png" alt="Lakshya Career Academy" className="app-device-card__logo" loading="lazy" width="600" height="209" decoding="async" />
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
                    <span className="app-device-chip">MPSC & UPSC</span>
                    <span className="app-device-chip">Notes & PYQs</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={`material-section-block${activeCategory === "lok-rajya" ? " is-active" : ""}`} id="lok-rajya" style={{display: activeCategory === "lok-rajya" ? "block" : "none", scrollMarginTop: "110px"}}>
            <div style={{"borderLeft": "4px solid var(--color-primary-burgundy)", "paddingLeft": "1.25rem", "marginBottom": "1.75rem"}}>
              <span className="txt-uppercase-cap" style={{"color": "var(--color-primary-burgundy)"}}>Section 05</span>
              <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.25rem"}}>Lok Rajya (लोकराज्य)</h2>
              <p style={{"color": "var(--color-text-secondary)", "fontSize": "1rem", "marginTop": "0.5rem", "maxWidth": "800px", "lineHeight": "1.6"}}>The official mouthpiece of the Maharashtra State Government providing authoritative data on departmental policies, social welfare initiatives, state budget stats, and historical commemorations. </p>
            </div>
            <div className="grid grid-3" style={{"gap": "2rem"}}>
              <article className="card-bespoke" style={{"padding": "2rem", "background": "#fff", "display": "flex", "flexDirection": "column"}}>
                <span style={{"background": "var(--color-primary-burgundy)", "color": "#fff", "fontSize": "0.75rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "width": "fit-content", "marginBottom": "1rem"}}>Govt of Maharashtra </span>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.5rem"}}>Lokrajya State Policy & Scheme Compendiums</h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem"}}>Official Marathi compilations detailing Maharashtra government decisions, cabinet approvals, irrigation projects, and social welfare schemes. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
                  <span style={{"fontSize": "0.8rem", "color": "var(--color-text-secondary)"}}>Official Marathi</span>
                  <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Academy%2C%20please%20share%20Lokrajya%20compilations%20and%20notes." target="_blank" className="btn btn--small btn--burgundy">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Get Lok Rajya">Get Lok Rajya</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "2rem", "background": "#fff", "display": "flex", "flexDirection": "column"}}>
                <span style={{"background": "var(--color-primary-burgundy)", "color": "#fff", "fontSize": "0.75rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "width": "fit-content", "marginBottom": "1rem"}}>Special Edition </span>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.5rem"}}>Maharashtra Icons & Cultural Heritage Special Issue</h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem"}}>Special Lokrajya editions commemorating Chhatrapati Shivaji Maharaj, Mahatma Phule, Dr. B.R. Ambedkar, and Rajarshi Shahu Maharaj. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
                  <span style={{"fontSize": "0.8rem", "color": "var(--color-text-secondary)"}}>Heritage & Reformers</span>
                  <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Academy%2C%20please%20share%20Lokrajya%20Heritage%20issue." target="_blank" className="btn btn--small btn--burgundy">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Get Lok Rajya">Get Lok Rajya</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "2rem", "background": "#fff", "display": "flex", "flexDirection": "column"}}>
                <span style={{"background": "#E2E8F0", "color": "var(--color-slate)", "fontSize": "0.75rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "width": "fit-content", "marginBottom": "1rem"}}>PDF Digital Library </span>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.5rem"}}>Lokrajya Monthly PDF Archives</h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem"}}>Searchable digital PDF repository of past 24 months of Lokrajya magazine. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
                  <span style={{"fontSize": "0.8rem", "color": "var(--color-text-muted)", "fontWeight": "600"}}>Status: Coming Soon</span>
                  <span className="btn btn--small" style={{"background": "#EDF2F7", "color": "#718096", "cursor": "not-allowed", "padding": "0.4rem 0.8rem", "borderRadius": "4px", "fontSize": "0.8rem", "fontWeight": "600"}}>Coming Soon</span>
                </div>
              </article>
            </div>
            <div className="school-books-app-promo" role="region" aria-label="Lakshya Career Academy Mobile App">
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
                  <span data-txt="Access Lakshya Academy learning resources through our mobile app.">Access Lakshya Academy learning resources through our mobile app.</span>
                </p>
                <div className="app-promo__cta-row">
                  <a href="https://play.google.com/store/apps/details?id=com.fzgiut.amgdvl" target="_blank" rel="noopener noreferrer" className="app-promo__btn" title="Download Lakshya Academy App on Google Play">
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
                      <img src="/assets/img/logo.png" alt="Lakshya Career Academy" className="app-device-card__logo" loading="lazy" width="600" height="209" decoding="async" />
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
                    <span className="app-device-chip">MPSC & UPSC</span>
                    <span className="app-device-chip">Notes & PYQs</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={`material-section-block${activeCategory === "pyq" ? " is-active" : ""}`} id="pyq" style={{display: activeCategory === "pyq" ? "block" : "none", scrollMarginTop: "110px"}}>
            <div style={{"borderLeft": "4px solid var(--color-gold)", "paddingLeft": "1.25rem", "marginBottom": "1.75rem"}}>
              <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Section 06</span>
              <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.25rem"}}>Previous Year Question Papers (PYQ)</h2>
              <p style={{"color": "var(--color-text-secondary)", "fontSize": "1rem", "marginTop": "0.5rem", "maxWidth": "800px", "lineHeight": "1.6"}}>12-Year topic-wise sorted previous year question bank with official answer keys, recurring topic weights, and trend analysis for MPSC Prelims and Mains. </p>
            </div>
            <div className="grid grid-3" style={{"gap": "2rem"}}>
              <article className="card-bespoke" style={{"padding": "2rem", "background": "#fff", "display": "flex", "flexDirection": "column"}}>
                <span style={{"background": "var(--color-slate)", "color": "#fff", "fontSize": "0.75rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "width": "fit-content", "marginBottom": "1rem"}}>Question Bank </span>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.5rem"}}>MPSC Rajyaseva 12-Year Topicwise PYQ Bank</h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem"}}>Topic-by-topic categorization of MPSC Rajyaseva Prelims and Mains papers from 2012 to 2024 with detailed solution explanations. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
                  <span style={{"fontSize": "0.8rem", "color": "var(--color-text-secondary)"}}>12-Year Archive</span>
                  <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Academy%2C%20please%20share%20MPSC%20PYQ%20Question%20Papers%20bank." target="_blank" className="btn btn--small btn--burgundy">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Request PYQs">Request PYQs</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "2rem", "background": "#fff", "display": "flex", "flexDirection": "column"}}>
                <span style={{"background": "var(--color-slate)", "color": "#fff", "fontSize": "0.75rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "width": "fit-content", "marginBottom": "1rem"}}>Combine Group B </span>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.5rem"}}>MPSC Combine Group B (PSI / STI / ASO) PYQ Book</h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem"}}>Subjectwise sorted past papers for PSI, STI, and ASO Preliminary and Mains examinations with subject weightage distribution charts. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
                  <span style={{"fontSize": "0.8rem", "color": "var(--color-text-secondary)"}}>PSI/STI/ASO Bank</span>
                  <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Academy%2C%20please%20share%20Combine%20Group%20B%20PYQ%20bank." target="_blank" className="btn btn--small btn--burgundy">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Request PYQs">Request PYQs</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "2rem", "background": "#fff", "display": "flex", "flexDirection": "column"}}>
                <span style={{"background": "#E2E8F0", "color": "var(--color-slate)", "fontSize": "0.75rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "width": "fit-content", "marginBottom": "1rem"}}>Interactive Test Mode </span>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.5rem"}}>Online Interactive PYQ Practice Portal</h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem"}}>Timed online PYQ practice portal with instant answer evaluation and explanation sheets. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
                  <span style={{"fontSize": "0.8rem", "color": "var(--color-text-muted)", "fontWeight": "600"}}>Status: Coming Soon</span>
                  <span className="btn btn--small" style={{"background": "#EDF2F7", "color": "#718096", "cursor": "not-allowed", "padding": "0.4rem 0.8rem", "borderRadius": "4px", "fontSize": "0.8rem", "fontWeight": "600"}}>Coming Soon</span>
                </div>
              </article>
            </div>
            <div className="school-books-app-promo" role="region" aria-label="Lakshya Career Academy Mobile App">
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
                  <span data-txt="Access Lakshya Academy learning resources through our mobile app.">Access Lakshya Academy learning resources through our mobile app.</span>
                </p>
                <div className="app-promo__cta-row">
                  <a href="https://play.google.com/store/apps/details?id=com.fzgiut.amgdvl" target="_blank" rel="noopener noreferrer" className="app-promo__btn" title="Download Lakshya Academy App on Google Play">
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
                      <img src="/assets/img/logo.png" alt="Lakshya Career Academy" className="app-device-card__logo" loading="lazy" width="600" height="209" decoding="async" />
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
                    <span className="app-device-chip">MPSC & UPSC</span>
                    <span className="app-device-chip">Notes & PYQs</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={`material-section-block${activeCategory === "syllabus" ? " is-active" : ""}`} id="syllabus" style={{display: activeCategory === "syllabus" ? "block" : "none", scrollMarginTop: "110px"}}>
            <div style={{"borderLeft": "4px solid var(--color-slate)", "paddingLeft": "1.25rem", "marginBottom": "2rem"}}>
              <span className="txt-uppercase-cap" style={{"color": "var(--color-slate)"}}>Section 07</span>
              <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.25rem"}}>Syllabus & Examination Pattern</h2>
              <p style={{"color": "var(--color-text-secondary)", "fontSize": "1rem", "marginTop": "0.5rem", "maxWidth": "800px", "lineHeight": "1.6"}}>Official bilingual syllabi and detailed examination scheme breakdowns for MPSC State Services (Rajyaseva), UPSC Civil Services, Combine Group B, and Saralseva recruitment. </p>
            </div>
            <div className="syllabus-grid">
              <article className="card-bespoke syllabus-card" role="button" tabIndex="0" aria-label="View Syllabus for MPSC Rajyaseva Preliminary Examination Syllabus" data-exam-title="MPSC Rajyaseva Preliminary Examination Syllabus" data-exam-badge="State Services" data-exam-desc="Bilingual official syllabus covering General Studies Paper I (200 Marks, 100 Questions) and CSAT Paper II (200 Marks, 80 Questions) across Current Events, History, Geography, Polity, Economy, Environment, and General Science." data-pdf-en="syllabus/2026-04-16-0_43329118462858096.pdf" data-pdf-mr="syllabus/2026-04-16-0_43329118462858096.pdf" data-bilingual="true" onClick={(e) => { e.preventDefault(); setModalCard(SYLLABUS_CARDS[0]); }} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setModalCard(SYLLABUS_CARDS[0]); } }} data-syl-idx="0">
                <div className="syllabus-card__top">
                  <span className="syllabus-card__badge">State Services</span>
                  <span className="syllabus-card__lang-pill syllabus-card__lang-pill--bilingual notranslate">English & मराठी</span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.6rem"}}>MPSC Rajyaseva Preliminary Examination Syllabus</h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.65", "marginBottom": "1.5rem"}}>Bilingual syllabus for General Studies Paper I (200 Marks, 100 Qs) and CSAT Paper II (200 Marks, 80 Qs) covering History, Geography, Polity, Economy, Environment & Aptitude. </p>
                <div className="syllabus-card__footer">
                  <span className="syllabus-card__meta">4 Pages • Bilingual PDF</span>
                  <button type="button" className="btn btn--small btn--burgundy syllabus-view-btn">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="View Syllabus">View Syllabus</span>
                    </span>
                  </button>
                </div>
              </article>
              <article className="card-bespoke syllabus-card" role="button" tabIndex="0" aria-label="View Syllabus for MPSC Combine Group B & C Prelims & Mains Syllabus" data-exam-title="MPSC Combine Group B & C (Prelims & Mains) Syllabus" data-exam-badge="Combine Group B & C" data-exam-desc="Topicwise syllabus for Maharashtra Non-Gazetted Combined Prelims (100 Marks, 100 Qs) and separate Group B & Group C Mains Examinations (400 Marks across Paper 1 Marathi/English & Paper 2 GS/Aptitude), plus PSI Physical & Interview details." data-pdf-en="syllabus/Combine_Group_B_C_English.pdf" data-pdf-mr="syllabus/2026-06-17-0.44948092441341014.pdf" data-bilingual="false" onClick={(e) => { e.preventDefault(); setModalCard(SYLLABUS_CARDS[1]); }} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setModalCard(SYLLABUS_CARDS[1]); } }} data-syl-idx="1">
                <div className="syllabus-card__top">
                  <span className="syllabus-card__badge">Combine Group B & C</span>
                  <span className="syllabus-card__lang-pill syllabus-card__lang-pill--bilingual notranslate">English & मराठी</span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.6rem"}}>MPSC Combine Group B & C (Prelims & Mains) Syllabus</h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.65", "marginBottom": "1.5rem"}}>Topicwise syllabus for Combined Prelims (100 Marks) and Group B & Group C Mains (400 Marks across Languages & GS/Aptitude), including PSI physical and interview stages. </p>
                <div className="syllabus-card__footer">
                  <span className="syllabus-card__meta">Prelims & Mains Syllabus • EN & MR</span>
                  <button type="button" className="btn btn--small btn--burgundy syllabus-view-btn">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="View Syllabus">View Syllabus</span>
                    </span>
                  </button>
                </div>
              </article>
              <article className="card-bespoke syllabus-card" role="button" tabIndex="0" aria-label="View Syllabus for Maharashtra Group-B (Non-Gazetted) Examination Scheme" data-exam-title="Maharashtra Group-B (Non-Gazetted) Examination Scheme" data-exam-badge="Combine Group B" data-exam-desc="Official revised Group-B examination scheme (Oct 2024) for ASO, STI, PSI, and Sub-Registrar Grade-1 covering pay scales, age limits, PSI physical standards (100M) & interview (40M), negative marking (1/4th), and merit rules." data-pdf-en="syllabus/Group_B_Scheme_English.pdf" data-pdf-mr="syllabus/2026-06-17-0.2671305968090084.pdf" data-bilingual="false" onClick={(e) => { e.preventDefault(); setModalCard(SYLLABUS_CARDS[2]); }} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setModalCard(SYLLABUS_CARDS[2]); } }} data-syl-idx="2">
                <div className="syllabus-card__top">
                  <span className="syllabus-card__badge">Combine Group B</span>
                  <span className="syllabus-card__lang-pill syllabus-card__lang-pill--bilingual notranslate">English & मराठी</span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.6rem"}}>Maharashtra Group-B (Non-Gazetted) Examination Scheme</h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.65", "marginBottom": "1.5rem"}}>Official revised scheme for ASO, STI, PSI, and Sub-Registrar Grade-1 detailing cadre eligibility, PSI ground test & interview structure, exam centers, and selection criteria. </p>
                <div className="syllabus-card__footer">
                  <span className="syllabus-card__meta">Revised Scheme • EN & MR PDFs</span>
                  <button type="button" className="btn btn--small btn--burgundy syllabus-view-btn">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="View Syllabus">View Syllabus</span>
                    </span>
                  </button>
                </div>
              </article>
              <article className="card-bespoke syllabus-card" role="button" tabIndex="0" aria-label="View Syllabus for Maharashtra Group-C Services Examination Scheme" data-exam-title="Maharashtra Group-C Services Examination Scheme" data-exam-badge="Combine Group C" data-exam-desc="Official revised Group-C scheme (May 2026) covering Industry Inspector, Excise SI, Technical Assistant, Tax Assistant, Clerk-Typist, and AMVI with Prelims (100M), Mains (400M / AMVI 300M), typing & physical criteria, and merit process." data-pdf-en="syllabus/Group_C_Scheme_English.pdf" data-pdf-mr="syllabus/2026-06-17-0.9373033867365388.pdf" data-bilingual="false" onClick={(e) => { e.preventDefault(); setModalCard(SYLLABUS_CARDS[3]); }} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setModalCard(SYLLABUS_CARDS[3]); } }} data-syl-idx="3">
                <div className="syllabus-card__top">
                  <span className="syllabus-card__badge">Combine Group C</span>
                  <span className="syllabus-card__lang-pill syllabus-card__lang-pill--bilingual notranslate">English & मराठी</span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.6rem"}}>Maharashtra Group-C Services Examination Scheme</h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.65", "marginBottom": "1.5rem"}}>Official revised scheme (May 2026) for Industry Inspector, Excise SI, Tax Assistant, Clerk-Typist, and AMVI detailing Prelims, Mains, typing requirements, and percentile norms. </p>
                <div className="syllabus-card__footer">
                  <span className="syllabus-card__meta">Revised May 2026 • EN & MR PDFs</span>
                  <button type="button" className="btn btn--small btn--burgundy syllabus-view-btn">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="View Syllabus">View Syllabus</span>
                    </span>
                  </button>
                </div>
              </article>
            </div>
            <div className="exam-pattern-wrapper" style={{"background": "#fff", "padding": "2.5rem", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.03)"}}>
              <div style={{"textAlign": "center", "marginBottom": "2.5rem"}}>
                <span className="txt-uppercase-cap" style={{"color": "var(--color-primary-burgundy)"}}>Official Examination Schemes</span>
                <h3 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.25rem"}}>UPSC & MPSC State Services Examination Pattern</h3>
                <p style={{"color": "var(--color-text-secondary)", "maxWidth": "750px", "margin": "0.5rem auto 0", "fontSize": "0.95rem", "lineHeight": "1.6"}}>A comprehensive comparison and structural guide to the Preliminary, Mains, Qualifying Papers, General Studies, Optional Subjects, Interview stage, and Merit Marks calculation. </p>
              </div>
              <div className="grid grid-2" style={{"gap": "2rem", "marginBottom": "2rem"}}>
                <div style={{"background": "var(--color-bg-light-orange)", "padding": "2rem", "borderRadius": "8px", "borderTop": "4px solid var(--color-primary-burgundy)"}}>
                  <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "1.25rem", "borderBottom": "1px solid rgba(0,0,0,0.08)", "paddingBottom": "0.75rem"}}>
                    <h3 className="h4" style={{"color": "var(--color-primary-burgundy)"}}>MPSC State Services (Rajyaseva)</h3>
                    <span style={{"background": "var(--color-primary-burgundy)", "color": "#fff", "fontSize": "0.75rem", "fontWeight": "700", "padding": "0.25rem 0.6rem", "borderRadius": "4px"}}>State Cadres</span>
                  </div>
                  <div style={{"background": "#fff", "padding": "1.25rem", "borderRadius": "6px", "border": "1px solid var(--color-border-subtle)", "marginBottom": "1.5rem"}}>
                    <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)", "paddingBottom": "0.5rem"}}>
                      <strong style={{"color": "var(--color-primary-burgundy)", "fontSize": "0.95rem"}}>1. Applicable Scheme (2025–2026 Examination Cycle)</strong>
                      <span style={{"fontSize": "0.75rem", "background": "var(--color-gold-muted)", "color": "var(--color-slate)", "fontWeight": "700", "padding": "0.15rem 0.5rem", "borderRadius": "3px"}}>2025–2026</span>
                    </div>
                    <div style={{"marginBottom": "1rem"}}>
                      <strong style={{"color": "var(--color-slate)", "fontSize": "0.85rem", "display": "block", "marginBottom": "0.25rem"}}>• Preliminary Examination (Screening Stage): 400 Marks</strong>
                      <ul style={{"fontSize": "0.85rem", "color": "var(--color-text-secondary)", "lineHeight": "1.6", "paddingLeft": "1.1rem", "marginBottom": "0.5rem"}}>
                        <li>
                          <strong>Paper I (General Studies):</strong>
 200 Marks | 100 MCQs | 2 Hours
                        </li>
                        <li>
                          <strong>Paper II (CSAT Aptitude):</strong>
 200 Marks | 80 MCQs | 2 Hours (Qualifying at 33%)
                        </li>
                        <li>
                          <em>Negative Marking: One-fourth (1/4th) of the marks assigned to a question.</em>
                        </li>
                      </ul>
                    </div>
                    <div style={{"marginBottom": "1rem"}}>
                      <strong style={{"color": "var(--color-slate)", "fontSize": "0.85rem", "display": "block", "marginBottom": "0.25rem"}}>• Main Examination (Descriptive Written): 1,750 Merit Marks</strong>
                      <ul style={{"fontSize": "0.85rem", "color": "var(--color-text-secondary)", "lineHeight": "1.6", "paddingLeft": "1.1rem", "marginBottom": "0.5rem"}}>
                        <li>
                          <strong>Qualifying Language Papers:</strong>
 Marathi (300 Marks) & English (300 Marks) — Minimum 25% required (Excluded from final merit total).
                        </li>
                        <li>
                          <strong>7 Merit Papers (1,750 Marks):</strong>
                          <br />
– Paper I: Essay Writing (250 Marks) 
                          <br />
– Papers II to V: General Studies I, II, III & IV (4 x 250 = 1,000 Marks) 
                          <br />
– Papers VI & VII: Optional Subject Paper 1 & 2 (2 x 250 = 500 Marks) 
                        </li>
                      </ul>
                    </div>
                    <div>
                      <strong style={{"color": "var(--color-slate)", "fontSize": "0.85rem", "display": "block", "marginBottom": "0.25rem"}}>• Interview & Final Merit Calculation</strong>
                      <ul style={{"fontSize": "0.85rem", "color": "var(--color-text-secondary)", "lineHeight": "1.6", "paddingLeft": "1.1rem"}}>
                        <li>
                          <strong>Personality Test / Interview:</strong>
 275 Marks
                        </li>
                        <li>
                          <strong>Final Merit Total:</strong>
 
                          <strong>2,025 Marks</strong>
 (Mains 1,750 + Interview 275)
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div style={{"background": "#fff", "padding": "1.25rem", "borderRadius": "6px", "border": "1px solid var(--color-border-subtle)"}}>
                    <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)", "paddingBottom": "0.5rem"}}>
                      <strong style={{"color": "var(--color-slate)", "fontSize": "0.95rem"}}>2. Announced Revised Scheme (2027 Cycle Onwards)</strong>
                      <span style={{"fontSize": "0.75rem", "background": "#E2E8F0", "color": "var(--color-slate)", "fontWeight": "700", "padding": "0.15rem 0.5rem", "borderRadius": "3px"}}>From 2027</span>
                    </div>
                    <div style={{"marginBottom": "0.85rem"}}>
                      <strong style={{"color": "var(--color-slate)", "fontSize": "0.85rem", "display": "block", "marginBottom": "0.25rem"}}>• Preliminary Examination: 400 Marks</strong>
                      <p style={{"fontSize": "0.85rem", "color": "var(--color-text-secondary)", "lineHeight": "1.5"}}>Objective format screening test.</p>
                    </div>
                    <div style={{"marginBottom": "0.85rem"}}>
                      <strong style={{"color": "var(--color-slate)", "fontSize": "0.85rem", "display": "block", "marginBottom": "0.25rem"}}>• Main Examination (Compulsory Papers): 1,250 Merit Marks</strong>
                      <ul style={{"fontSize": "0.85rem", "color": "var(--color-text-secondary)", "lineHeight": "1.6", "paddingLeft": "1.1rem"}}>
                        <li>
                          <strong>Qualifying Papers:</strong>
 Marathi & English language papers (Excluded from final merit total).
                        </li>
                        <li>
                          <strong>5 Compulsory Merit Papers (1,250 Marks):</strong>
 Essay (250 Marks) + GS I, II, III & IV (4 x 250 = 1,000 Marks).
                        </li>
                        <li>
                          <em>Note: Optional subjects removed from the 2027 cycle onwards.</em>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <strong style={{"color": "var(--color-slate)", "fontSize": "0.85rem", "display": "block", "marginBottom": "0.25rem"}}>• Interview & Revised Merit Calculation</strong>
                      <ul style={{"fontSize": "0.85rem", "color": "var(--color-text-secondary)", "lineHeight": "1.6", "paddingLeft": "1.1rem"}}>
                        <li>
                          <strong>Personality Test / Interview:</strong>
 175 Marks
                        </li>
                        <li>
                          <strong>Final Merit Total:</strong>
 
                          <strong>1,525 Marks</strong>
 (Mains 1,250 + Interview 175)
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div style={{"background": "var(--color-bg-light-orange)", "padding": "2rem", "borderRadius": "8px", "borderTop": "4px solid var(--color-gold)"}}>
                  <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "1.25rem", "borderBottom": "1px solid rgba(0,0,0,0.08)", "paddingBottom": "0.75rem"}}>
                    <h3 className="h4" style={{"color": "var(--color-slate)"}}>UPSC Civil Services Examination (CSE)</h3>
                    <span style={{"background": "var(--color-gold)", "color": "var(--color-slate)", "fontSize": "0.75rem", "fontWeight": "700", "padding": "0.25rem 0.6rem", "borderRadius": "4px"}}>All India Services</span>
                  </div>
                  <div style={{"marginBottom": "1.5rem"}}>
                    <strong style={{"color": "var(--color-slate)", "fontSize": "1rem", "display": "block", "marginBottom": "0.5rem"}}>1. Preliminary Examination (Screening Stage)</strong>
                    <ul style={{"fontSize": "0.9rem", "color": "var(--color-text-secondary)", "lineHeight": "1.7", "paddingLeft": "1.2rem"}}>
                      <li>
                        <strong>Total Marks:</strong>
 400 Marks (Objective MCQs)
                      </li>
                      <li>
                        <strong>Paper I (General Studies 1):</strong>
 200 Marks | 100 MCQs | 2 Hours (Determines Cutoff for Mains)
                      </li>
                      <li>
                        <strong>Paper II (CSAT General Studies 2):</strong>
 200 Marks | 80 MCQs | 2 Hours (Qualifying: Minimum 33% / 66 Marks required)
                      </li>
                      <li>
                        <em>Negative Marking: One-third (1/3rd) of the marks assigned to a question.</em>
                      </li>
                    </ul>
                  </div>
                  <div style={{"marginBottom": "1.5rem"}}>
                    <strong style={{"color": "var(--color-slate)", "fontSize": "1rem", "display": "block", "marginBottom": "0.5rem"}}>2. Main Examination (Descriptive Written)</strong>
                    <ul style={{"fontSize": "0.9rem", "color": "var(--color-text-secondary)", "lineHeight": "1.7", "paddingLeft": "1.2rem"}}>
                      <li>
                        <strong>Qualifying Papers (Excluded from merit total):</strong>
                        <br />
• Paper A: Indian Language (300 Marks – Min 25%) 
                        <br />
• Paper B: English Language (300 Marks – Min 25%) 
                      </li>
                      <li>
                        <strong>7 Papers Counted for Merit (1,750 Marks):</strong>
                        <br />
• Paper I: Essay Writing (250 Marks) 
                        <br />
• Paper II: General Studies I (Indian Heritage, History, Geo & Society — 250 Marks) 
                        <br />
• Paper III: General Studies II (Governance, Polity & IR — 250 Marks) 
                        <br />
• Paper IV: General Studies III (Econ, Sci-Tech, Security — 250 Marks) 
                        <br />
• Paper V: General Studies IV (Ethics, Integrity & Aptitude — 250 Marks) 
                        <br />
• Paper VI & VII: Optional Subject Paper 1 & 2 (2 x 250 = 500 Marks) 
                      </li>
                    </ul>
                  </div>
                  <div>
                    <strong style={{"color": "var(--color-slate)", "fontSize": "1rem", "display": "block", "marginBottom": "0.5rem"}}>3. Interview & Final Merit Marks</strong>
                    <ul style={{"fontSize": "0.9rem", "color": "var(--color-text-secondary)", "lineHeight": "1.7", "paddingLeft": "1.2rem"}}>
                      <li>
                        <strong>Personality Test / Interview:</strong>
 275 Marks (Dholpur House, New Delhi)
                      </li>
                      <li>
                        <strong>Final Merit Total:</strong>
 
                        <strong>2,025 Marks</strong>
 (Mains 1,750 + Interview 275)
                      </li>
                      <li>
                        <em>Final All India Rank (AIR) list generated out of 2,025 total marks.</em>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div style={{"background": "#FFFBEB", "border": "1px solid #FCD34D", "padding": "1.25rem 1.5rem", "borderRadius": "6px", "fontSize": "0.85rem", "color": "#92400E", "lineHeight": "1.6"}}>
                <strong>📌 Official Examination Notification Note:</strong>
Candidates must follow the official notifications issued for their specific examination year. Please verify the latest official schemes directly on the Commission websites: 
                <a href="https://upsc.gov.in/" target="_blank" rel="noopener" style={{"color": "var(--color-primary-burgundy)", "fontWeight": "700", "textDecoration": "underline"}}>UPSC Official Website (upsc.gov.in)</a>
 and 
                <a href="https://mpsc.gov.in/" target="_blank" rel="noopener" style={{"color": "var(--color-primary-burgundy)", "fontWeight": "700", "textDecoration": "underline"}}>MPSC Official Website (mpsc.gov.in)</a>
. 
              </div>
            </div>
            <div className="school-books-app-promo" role="region" aria-label="Lakshya Career Academy Mobile App">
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
                  <span data-txt="Access Lakshya Academy learning resources through our mobile app.">Access Lakshya Academy learning resources through our mobile app.</span>
                </p>
                <div className="app-promo__cta-row">
                  <a href="https://play.google.com/store/apps/details?id=com.fzgiut.amgdvl" target="_blank" rel="noopener noreferrer" className="app-promo__btn" title="Download Lakshya Academy App on Google Play">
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
                      <img src="/assets/img/logo.png" alt="Lakshya Career Academy" className="app-device-card__logo" loading="lazy" width="600" height="209" decoding="async" />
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
                    <span className="app-device-chip">MPSC & UPSC</span>
                    <span className="app-device-chip">Notes & PYQs</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CourseConsultationSection
        heading="Order Study Material & Syllabi"
        description="Connect with our academic library desk to receive study material booklets, NCERT compendiums, and official syllabus copies."
        submitLabel="Send Material Request 💬"
      />

      <div
        className={`syllabus-modal${modalCard ? ' is-open' : ''}`}
        id="syllabusModal"
        role="dialog"
        aria-modal="true"
        aria-hidden={!modalCard}
        aria-labelledby="syllabusModalTitle"
        onClick={(e) => { if (e.target === e.currentTarget) setModalCard(null); }}
      >
        <div className="syllabus-modal__dialog">
          <div className="syllabus-modal__header">
            <span className="syllabus-modal__badge" id="syllabusModalBadge">{modalCard?.badge || 'OFFICIAL SYLLABUS'}</span>
            <h3 className="syllabus-modal__title" id="syllabusModalTitle">{modalCard?.title || 'MPSC Syllabus'}</h3>
            <button
              ref={closeBtnRef}
              type="button"
              className="syllabus-modal__close"
              id="syllabusModalClose"
              aria-label="Close Syllabus Selector"
              onClick={() => setModalCard(null)}
            >
              &times;
            </button>
          </div>
          <div className="syllabus-modal__body">
            <p className="syllabus-modal__desc" id="syllabusModalDesc">{modalCard?.desc || ''}</p>
            <span className="syllabus-modal__prompt notranslate">
              Choose Syllabus Language / अभ्यासक्रमाची भाषा निवडा
            </span>
            <div className="syllabus-modal__lang-grid" id="syllabusModalLangGrid">
              {modalCard && (
                <>
                  {modalCard.pdfEn ? (
                    <a
                      href={modalCard.pdfEn}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="syllabus-lang-btn is-available"
                      aria-label="Open English Syllabus PDF in new tab"
                    >
                      <div className="syllabus-lang-btn__head">
                        <span className="syllabus-lang-btn__name notranslate">English</span>
                        <span className="syllabus-lang-btn__status">{modalCard.bilingual ? 'Bilingual PDF' : 'Available'}</span>
                      </div>
                      <span className="syllabus-lang-btn__sub">
                        {modalCard.bilingual ? 'Combined English & Marathi syllabus PDF' : 'Official English syllabus PDF document'}
                      </span>
                      <span className="syllabus-lang-btn__cta">Open English PDF ↗</span>
                    </a>
                  ) : (
                    <div className="syllabus-lang-btn is-unavailable" aria-disabled="true">
                      <div className="syllabus-lang-btn__head">
                        <span className="syllabus-lang-btn__name notranslate">English</span>
                        <span className="syllabus-lang-btn__status">Unavailable</span>
                      </div>
                      <span className="syllabus-lang-btn__sub">English version of this document is unavailable.</span>
                      <span className="syllabus-lang-btn__cta">Document Unavailable</span>
                    </div>
                  )}

                  {modalCard.pdfMr ? (
                    <a
                      href={modalCard.pdfMr}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="syllabus-lang-btn is-available"
                      aria-label="Open मराठी Syllabus PDF in new tab"
                    >
                      <div className="syllabus-lang-btn__head">
                        <span className="syllabus-lang-btn__name notranslate">मराठी</span>
                        <span className="syllabus-lang-btn__status">{modalCard.bilingual ? 'द्विभाषिक PDF' : 'उपलब्ध'}</span>
                      </div>
                      <span className="syllabus-lang-btn__sub">
                        {modalCard.bilingual ? 'इंग्रजी आणि मराठी संयुक्त अभ्यासक्रम PDF' : 'अधिकृत मराठी अभ्यासक्रम व परीक्षा योजना PDF'}
                      </span>
                      <span className="syllabus-lang-btn__cta">मराठी PDF उघडा ↗</span>
                    </a>
                  ) : (
                    <div className="syllabus-lang-btn is-unavailable" aria-disabled="true">
                      <div className="syllabus-lang-btn__head">
                        <span className="syllabus-lang-btn__name notranslate">मराठी</span>
                        <span className="syllabus-lang-btn__status">Unavailable</span>
                      </div>
                      <span className="syllabus-lang-btn__sub">या दस्तऐवजाची मराठी प्रत उपलब्ध नाही.</span>
                      <span className="syllabus-lang-btn__cta">Document Unavailable</span>
                    </div>
                  )}
                </>
              )}
            </div>
            <p className="syllabus-modal__note" id="syllabusModalNote">{missingNote}</p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
