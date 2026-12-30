import React from 'react';
import '../styles/class-material.css';
import MainLayout from '../layouts/MainLayout';
import { MaterialOrderSection } from '../components/sections/CourseConsultationSection';
import AppPromoBanner from '../components/common/AppPromoBanner';

export default function ClassNotes() {
  return (
    <MainLayout bodyClassOverride="study-page class-material-page">
      <section className="section-flagship-banner">
        <div className="flagship-banner flagship-banner--class-material" data-parallax="">
          <picture className="flagship-banner__img flagship-banner__img--class-material">
            <img className="img-full flagship-banner__img-class-material" src="/assets/img/class-material-hero.jpg" alt="Lakshya Career Academy Library and Classroom Study Material Repository" fetchPriority="high" width="1024" height="437" decoding="async" />
          </picture>
          <div className="flagship-banner__overlay" />
          <span className="flagship-banner__header-txt">
            <span className="pulse-indicator" style={{"marginRight": "6px"}} />
 Academic Repository • Classroom Materials 
          </span>
          <div className="flagship-banner__content txt-colorway-light">
            <h1 className="flagship-banner__title">
              <span data-fit-txt="">CLASS NOTES</span>
            </h1>
          </div>
          <div className="flagship-banner__txt">
            <p className="flagship-banner__txt-col">
Subjectwise Master Notes
              <br />
Descriptive & Objective Formats 
            </p>
            <p className="flagship-banner__txt-col">
Comprehensive Syllabus Coverage
              <br />
Prepared by Expert Lakshya Faculty 
            </p>
          </div>
        </div>
      </section>

      <section className="section-pillars pv-large bg-colorway-dark-beige">
        <div className="section section--large">
          <div className="section-header" style={{"textAlign": "center", "marginBottom": "2.5rem"}}>
            <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Classroom Archives</span>
            <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem"}}>Subjectwise Class Notes & Resources</h2>
            <p className="lead" style={{"maxWidth": "720px", "margin": "0.75rem auto 0", "fontSize": "1rem", "color": "var(--color-text-muted)"}}>Comprehensive classroom study material and faculty notes covering all subjects for competitive examinations. </p>
          </div>
          <div className="material-section-block" id="class-notes" style={{"scrollMarginTop": "110px"}}>
            <div style={{"borderLeft": "4px solid var(--color-primary-burgundy)", "paddingLeft": "1.25rem", "marginBottom": "1.75rem"}}>
              <span className="txt-uppercase-cap" style={{"color": "var(--color-primary-burgundy)"}}>Section 01</span>
              <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.25rem"}}>Class Notes</h2>
              <p style={{"color": "var(--color-text-secondary)", "fontSize": "1rem", "marginTop": "0.5rem", "maxWidth": "800px", "lineHeight": "1.6"}}>Concise chapter-wise analytical digests and subjectwise master notes prepared by Atul Nikumbh sir and expert faculty, directly mapped to updated MPSC descriptive and objective examination blueprints. </p>
            </div>
            <div className="grid grid-3" style={{"gap": "2rem"}}>
              <article className="class-note-card">
                <div className="class-note-card-top">
                  <span className="class-note-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="Class Notes">Class Notes</span>
                  </span>
                  <svg className="class-note-corner-illust" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 2a10 10 0 0 1 10 10c0 5.5-4.5 10-10 10S2 17.5 2 12A10 10 0 0 1 12 2z" />
                    <path d="M12 6c-3 3-3 7 0 10 3-3 3-7 0-10z" />
                    <line x1="12" y1="2" x2="12" y2="22" />
                  </svg>
                </div>
                <h3 className="class-note-title">
                  <span data-txt="Biology">Biology</span>
                </h3>
                <div className="class-note-title-bar" />
                <p className="class-note-desc">
                  <span data-txt="Comprehensive classroom master notes covering botany, zoology, human physiology, cytology, and ecology for MPSC exams.">Comprehensive classroom master notes covering botany, zoology, human physiology, cytology, and ecology for MPSC exams.</span>
                </p>
                <div className="class-note-books-showcase">
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Biology%20English.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Biology English Edition PDF" aria-label="Open Biology English Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-bio-en.png" alt="Biology English Edition Class Notes" className="class-note-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Biology%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Biology Marathi Edition PDF" aria-label="Open Biology Marathi Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-bio-mr.png" alt="Biology Marathi Edition Class Notes" className="class-note-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="class-note-actions">
                  <a href="/assets/pdf/Biology%20English.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View English PDF">View English PDF</span>
                  </a>
                  <a href="/assets/pdf/Biology%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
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
              <article className="class-note-card">
                <div className="class-note-card-top">
                  <span className="class-note-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="Class Notes">Class Notes</span>
                  </span>
                  <svg className="class-note-corner-illust" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <h3 className="class-note-title">
                  <span data-txt="Disaster Management">Disaster Management</span>
                </h3>
                <div className="class-note-title-bar" />
                <p className="class-note-desc">
                  <span data-txt="Comprehensive analytical digests on disaster mitigation, NDMA guidelines, vulnerability mapping, and environmental hazards.">Comprehensive analytical digests on disaster mitigation, NDMA guidelines, vulnerability mapping, and environmental hazards.</span>
                </p>
                <div className="class-note-books-showcase">
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Disaster%20managment%20Eng.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Disaster Management English Edition PDF" aria-label="Open Disaster Management English Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-dm-en.png" alt="Disaster Management English Edition Class Notes" className="class-note-book-img" loading="lazy" width="546" height="621" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Disaster%20manageent%20marathi.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Disaster Management Marathi Edition PDF" aria-label="Open Disaster Management Marathi Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-dm-mr.png" alt="Disaster Management Marathi Edition Class Notes" className="class-note-book-img" loading="lazy" width="546" height="621" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="class-note-actions">
                  <a href="/assets/pdf/Disaster%20managment%20Eng.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View English PDF">View English PDF</span>
                  </a>
                  <a href="/assets/pdf/Disaster%20manageent%20marathi.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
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
              <article className="class-note-card">
                <div className="class-note-card-top">
                  <span className="class-note-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="Class Notes">Class Notes</span>
                  </span>
                  <svg className="class-note-corner-illust" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                  </svg>
                </div>
                <h3 className="class-note-title">
                  <span data-txt="English Grammar & Vocabulary">English Grammar & Vocabulary</span>
                </h3>
                <div className="class-note-title-bar" />
                <p className="class-note-desc">
                  <span data-txt="Comprehensive study material covering English grammar rules, vocabulary, and language skills for competitive examinations.">Comprehensive study material covering English grammar rules, vocabulary, and language skills for competitive examinations.</span>
                </p>
                <div className="class-note-books-showcase" style={{"gridTemplateColumns": "1fr", "maxWidth": "175px", "margin": "auto auto 1.35rem"}}>
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/English%20Grammer%20%26%20Vocabulary.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open English Grammar & Vocabulary PDF" aria-label="Open English Grammar & Vocabulary PDF">
                      <img src="/assets/img/class-material/class-notes-book-eng-vocab.png" alt="English Grammar and Vocabulary Class Notes" className="class-note-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                </div>
                <div className="class-note-actions" style={{"gridTemplateColumns": "1fr"}}>
                  <a href="/assets/pdf/English%20Grammer%20%26%20Vocabulary.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn" style={{"width": "100%"}}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View PDF">View PDF</span>
                  </a>
                </div>
              </article>
              <article className="class-note-card">
                <div className="class-note-card-top">
                  <span className="class-note-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="Class Notes">Class Notes</span>
                  </span>
                  <svg className="class-note-corner-illust" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3v18" />
                    <rect x="6" y="8" width="12" height="5" rx="1" />
                    <line x1="6" y1="8" x2="3" y2="14" />
                    <line x1="18" y1="8" x2="21" y2="14" />
                    <path d="M2 14h2M20 14h2" />
                  </svg>
                </div>
                <h3 className="class-note-title">
                  <span data-txt="Ethics">Ethics</span>
                </h3>
                <div className="class-note-title-bar" />
                <p className="class-note-desc">
                  <span data-txt="Study material covering ethical principles, integrity, aptitude, values, and ethics-related topics for competitive examinations.">Study material covering ethical principles, integrity, aptitude, values, and ethics-related topics for competitive examinations.</span>
                </p>
                <div className="class-note-books-showcase">
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Ethics%20English.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Ethics English Edition PDF" aria-label="Open Ethics English Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-ethics-en.png" alt="Ethics English Edition Class Notes" className="class-note-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Ethics%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Ethics Marathi Edition PDF" aria-label="Open Ethics Marathi Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-ethics-mr.png" alt="Ethics Marathi Edition Class Notes" className="class-note-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="class-note-actions">
                  <a href="/assets/pdf/Ethics%20English.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View English PDF">View English PDF</span>
                  </a>
                  <a href="/assets/pdf/Ethics%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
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
              <article className="class-note-card">
                <div className="class-note-card-top">
                  <span className="class-note-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="Class Notes">Class Notes</span>
                  </span>
                  <svg className="class-note-corner-illust" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                  </svg>
                </div>
                <h3 className="class-note-title">
                  <span data-txt="General Science PYQ">General Science PYQ</span>
                </h3>
                <div className="class-note-title-bar" />
                <p className="class-note-desc">
                  <span data-txt="Core physical and chemical sciences compendium covering fundamental concepts, everyday applications, and technology blueprints.">Core physical and chemical sciences compendium covering fundamental concepts, everyday applications, and technology blueprints.</span>
                </p>
                <div className="class-note-books-showcase">
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/General%20Science%20English%20PYQ.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open General Science English PYQ PDF" aria-label="Open General Science English PYQ PDF">
                      <img src="/assets/img/class-material/class-notes-book-sci-pyq-en.png" alt="General Science PYQ English Edition Class Notes" className="class-note-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                  <div className="class-note-book-col">
                    <div className="class-note-book-cover-link" style={{"cursor": "default"}} title="Marathi Edition Coming Soon">
                      <img src="/assets/img/class-material/class-notes-book-sci-pyq-mr.png" alt="General Science PYQ Marathi Edition Class Notes (Coming Soon)" className="class-note-book-img" loading="lazy" style={{"opacity": "0.9"}} width="546" height="694" decoding="async" />
                    </div>
                    <div className="class-note-edition-pill" style={{"background": "#64748B"}}>
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="class-note-actions">
                  <a href="/assets/pdf/General%20Science%20English%20PYQ.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View English PDF">View English PDF</span>
                  </a>
                  <span className="class-note-btn-disabled" style={{"width": "100%", "borderRadius": "9999px", "fontSize": "clamp(0.74rem, 1.05vw, 0.82rem)", "padding": "0.65rem 0.45rem", "justifyContent": "center", "display": "inline-flex", "alignItems": "center", "gap": "0.4rem"}} title="Marathi Edition Coming Soon">
                    <span data-txt="Coming Soon">Coming Soon</span>
                  </span>
                </div>
              </article>
              <article className="class-note-card">
                <div className="class-note-card-top">
                  <span className="class-note-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="Class Notes">Class Notes</span>
                  </span>
                  <svg className="class-note-corner-illust" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 21h18M3 10h18M5 10v11M9 10v11M15 10v11M19 10v11M12 2L2 7h20L12 2z" />
                  </svg>
                </div>
                <h3 className="class-note-title">
                  <span data-txt="Governance">Governance</span>
                </h3>
                <div className="class-note-title-bar" />
                <p className="class-note-desc">
                  <span data-txt="Comprehensive study material covering governance concepts, transparency, accountability, public administration, citizen participation, and government policies for competitive examinations.">Comprehensive study material covering governance concepts, transparency, accountability, public administration, citizen participation, and government policies for competitive examinations.</span>
                </p>
                <div className="class-note-books-showcase">
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Governance%20English.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Governance English Edition PDF" aria-label="Open Governance English Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-gov-en.png" alt="Governance English Edition Class Notes" className="class-note-book-img" loading="lazy" width="545" height="693" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Governance%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Governance Marathi Edition PDF" aria-label="Open Governance Marathi Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-gov-mr.png" alt="Governance Marathi Edition Class Notes" className="class-note-book-img" loading="lazy" width="545" height="693" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="class-note-actions">
                  <a href="/assets/pdf/Governance%20English.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View English PDF">View English PDF</span>
                  </a>
                  <a href="/assets/pdf/Governance%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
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
              <article className="class-note-card">
                <div className="class-note-card-top">
                  <span className="class-note-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="Class Notes">Class Notes</span>
                  </span>
                  <svg className="class-note-corner-illust" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 2v4M4 10h16M4 21h16M6 10v11M10 10v11M14 10v11M18 10v11M12 6a4 4 0 0 0-4 4h8a4 4 0 0 0-4-4z" />
                  </svg>
                </div>
                <h3 className="class-note-title">
                  <span data-txt="Indian Polity – Part 1">Indian Polity – Part 1</span>
                </h3>
                <div className="class-note-title-bar" />
                <p className="class-note-desc">
                  <span data-txt="Comprehensive study material covering the Indian Constitution, constitutional framework, political institutions, and fundamental principles of Indian governance.">Comprehensive study material covering the Indian Constitution, constitutional framework, political institutions, and fundamental principles of Indian governance.</span>
                </p>
                <div className="class-note-books-showcase">
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Indian%20Polity%20English%20Part%201.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Indian Polity Part 1 English Edition PDF" aria-label="Open Indian Polity Part 1 English Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-polity-part1-en.png" alt="Indian Polity Part 1 English Edition Class Notes" className="class-note-book-img" loading="lazy" width="545" height="693" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Indian%20Polity%20Marathi%20Part%201.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Indian Polity Part 1 Marathi Edition PDF" aria-label="Open Indian Polity Part 1 Marathi Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-polity-part1-mr.png" alt="Indian Polity Part 1 Marathi Edition Class Notes" className="class-note-book-img" loading="lazy" width="545" height="693" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="class-note-actions">
                  <a href="/assets/pdf/Indian%20Polity%20English%20Part%201.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View English PDF">View English PDF</span>
                  </a>
                  <a href="/assets/pdf/Indian%20Polity%20Marathi%20Part%201.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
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
              <article className="class-note-card">
                <div className="class-note-card-top">
                  <span className="class-note-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="Class Notes">Class Notes</span>
                  </span>
                  <svg className="class-note-corner-illust" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 2v4M4 10h16M4 21h16M6 10v11M10 10v11M14 10v11M18 10v11M12 6a4 4 0 0 0-4 4h8a4 4 0 0 0-4-4z" />
                  </svg>
                </div>
                <h3 className="class-note-title">
                  <span data-txt="Indian Polity – Part 2">Indian Polity – Part 2</span>
                </h3>
                <div className="class-note-title-bar" />
                <p className="class-note-desc">
                  <span data-txt="Detailed study material covering advanced topics in Indian Polity, constitutional provisions, governance structures, and important political concepts for competitive examinations.">Detailed study material covering advanced topics in Indian Polity, constitutional provisions, governance structures, and important political concepts for competitive examinations.</span>
                </p>
                <div className="class-note-books-showcase">
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Indian%20Polity%20English%20Part%202.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Indian Polity Part 2 English Edition PDF" aria-label="Open Indian Polity Part 2 English Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-polity-part2-en.png" alt="Indian Polity Part 2 English Edition Class Notes" className="class-note-book-img" loading="lazy" width="545" height="693" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Indian%20Polity%20Marthi%20part%202.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Indian Polity Part 2 Marathi Edition PDF" aria-label="Open Indian Polity Part 2 Marathi Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-polity-part2-mr.png" alt="Indian Polity Part 2 Marathi Edition Class Notes" className="class-note-book-img" loading="lazy" width="545" height="693" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="class-note-actions">
                  <a href="/assets/pdf/Indian%20Polity%20English%20Part%202.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View English PDF">View English PDF</span>
                  </a>
                  <a href="/assets/pdf/Indian%20Polity%20Marthi%20part%202.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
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
              <article className="class-note-card">
                <div className="class-note-card-top">
                  <span className="class-note-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="Class Notes">Class Notes</span>
                  </span>
                  <svg className="class-note-corner-illust" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <h3 className="class-note-title">
                  <span data-txt="Indian Society">Indian Society</span>
                </h3>
                <div className="class-note-title-bar" />
                <p className="class-note-desc">
                  <span data-txt="Study material covering the structure, diversity, social issues, traditions, and development of Indian society.">Study material covering the structure, diversity, social issues, traditions, and development of Indian society.</span>
                </p>
                <div className="class-note-books-showcase">
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Indian%20Society%20English.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Indian Society English Edition PDF" aria-label="Open Indian Society English Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-society-en.png" alt="Indian Society English Edition Class Notes" className="class-note-book-img" loading="lazy" width="545" height="693" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Indian%20Society%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Indian Society Marathi Edition PDF" aria-label="Open Indian Society Marathi Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-society-mr.png" alt="Indian Society Marathi Edition Class Notes" className="class-note-book-img" loading="lazy" width="545" height="693" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="class-note-actions">
                  <a href="/assets/pdf/Indian%20Society%20English.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View English PDF">View English PDF</span>
                  </a>
                  <a href="/assets/pdf/Indian%20Society%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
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
              <article className="class-note-card">
                <div className="class-note-card-top">
                  <span className="class-note-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="Class Notes">Class Notes</span>
                  </span>
                  <svg className="class-note-corner-illust" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <h3 className="class-note-title">
                  <span data-txt="Internal Security">Internal Security</span>
                </h3>
                <div className="class-note-title-bar" />
                <p className="class-note-desc">
                  <span data-txt="Comprehensive study material covering internal security challenges, border management, cyber security, terrorism, insurgency, organised crime, and the role of security agencies.">Comprehensive study material covering internal security challenges, border management, cyber security, terrorism, insurgency, organised crime, and the role of security agencies.</span>
                </p>
                <div className="class-note-books-showcase">
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Internal%20Security%20english.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Internal Security English Edition PDF" aria-label="Open Internal Security English Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-security-en.png" alt="Internal Security English Edition Class Notes" className="class-note-book-img" loading="lazy" width="545" height="693" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Internal%20Security%20marathi.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Internal Security Marathi Edition PDF" aria-label="Open Internal Security Marathi Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-security-mr.png" alt="Internal Security Marathi Edition Class Notes" className="class-note-book-img" loading="lazy" width="545" height="693" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="class-note-actions">
                  <a href="/assets/pdf/Internal%20Security%20english.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View English PDF">View English PDF</span>
                  </a>
                  <a href="/assets/pdf/Internal%20Security%20marathi.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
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
              <article className="class-note-card">
                <div className="class-note-card-top">
                  <span className="class-note-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="Class Notes">Class Notes</span>
                  </span>
                  <svg className="class-note-corner-illust" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </div>
                <h3 className="class-note-title">
                  <span data-txt="International Relations">International Relations</span>
                </h3>
                <div className="class-note-title-bar" />
                <p className="class-note-desc">
                  <span data-txt="Study material covering India's foreign policy, relations with neighbouring countries, bilateral and multilateral relations, international organisations, and important global developments.">Study material covering India's foreign policy, relations with neighbouring countries, bilateral and multilateral relations, international organisations, and important global developments.</span>
                </p>
                <div className="class-note-books-showcase">
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/International%20Relations%20English.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open International Relations English Edition PDF" aria-label="Open International Relations English Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-ir-en.png" alt="International Relations English Edition Class Notes" className="class-note-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/International%20Relations%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open International Relations Marathi Edition PDF" aria-label="Open International Relations Marathi Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-ir-mr.png" alt="International Relations Marathi Edition Class Notes" className="class-note-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="class-note-actions">
                  <a href="/assets/pdf/International%20Relations%20English.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View English PDF">View English PDF</span>
                  </a>
                  <a href="/assets/pdf/International%20Relations%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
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
              <article className="class-note-card">
                <div className="class-note-card-top">
                  <span className="class-note-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="Class Notes">Class Notes</span>
                  </span>
                  <svg className="class-note-corner-illust" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
                  </svg>
                </div>
                <h3 className="class-note-title">
                  <span data-txt="Marathi Grammar (मराठी व्याकरण)">Marathi Grammar (मराठी व्याकरण)</span>
                </h3>
                <div className="class-note-title-bar" />
                <p className="class-note-desc">
                  <span data-txt="मराठी व्याकरणातील शब्दांच्या जाती, संधी, समास, काळ, प्रयोग, वाक्यरचना, म्हणी आणि वाक्प्रचार यांचा अभ्यास करण्यासाठी उपयुक्त अभ्यास साहित्य.">मराठी व्याकरणातील शब्दांच्या जाती, संधी, समास, काळ, प्रयोग, वाक्यरचना, म्हणी आणि वाक्प्रचार यांचा अभ्यास करण्यासाठी उपयुक्त अभ्यास साहित्य.</span>
                </p>
                <div className="class-note-books-showcase" style={{"gridTemplateColumns": "1fr", "maxWidth": "175px", "margin": "auto auto 1.35rem"}}>
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Marathi%20Grammer.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Marathi Grammar PDF" aria-label="Open Marathi Grammar PDF">
                      <img src="/assets/img/class-material/class-notes-book-marathi-grammar.png" alt="Marathi Grammar Class Notes" className="class-note-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="class-note-actions" style={{"gridTemplateColumns": "1fr"}}>
                  <a href="/assets/pdf/Marathi%20Grammer.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn" style={{"width": "100%"}}>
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
              <article className="class-note-card">
                <div className="class-note-card-top">
                  <span className="class-note-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="Class Notes">Class Notes</span>
                  </span>
                  <svg className="class-note-corner-illust" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 22h14M5 2h14M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2z" />
                  </svg>
                </div>
                <h3 className="class-note-title">
                  <span data-txt="Modern History Part 1">Modern History Part 1</span>
                </h3>
                <div className="class-note-title-bar" />
                <p className="class-note-desc">
                  <span data-txt="Study material covering the arrival of European powers in India, the establishment of British rule, major historical events, and the early phase of the Indian freedom struggle.">Study material covering the arrival of European powers in India, the establishment of British rule, major historical events, and the early phase of the Indian freedom struggle.</span>
                </p>
                <div className="class-note-books-showcase">
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Modern%20India%20History%20English%20Part%201.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Modern History Part 1 English Edition PDF" aria-label="Open Modern History Part 1 English Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-history-p1-en.png" alt="Modern History Part 1 English Edition Class Notes" className="class-note-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Modern%20indian%20History%20part%20I%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Modern History Part 1 Marathi Edition PDF" aria-label="Open Modern History Part 1 Marathi Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-history-p1-mr.png" alt="Modern History Part 1 Marathi Edition Class Notes" className="class-note-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="class-note-actions">
                  <a href="/assets/pdf/Modern%20India%20History%20English%20Part%201.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View English PDF">View English PDF</span>
                  </a>
                  <a href="/assets/pdf/Modern%20indian%20History%20part%20I%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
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
              <article className="class-note-card">
                <div className="class-note-card-top">
                  <span className="class-note-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="Class Notes">Class Notes</span>
                  </span>
                  <svg className="class-note-corner-illust" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 22h14M5 2h14M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2z" />
                  </svg>
                </div>
                <h3 className="class-note-title">
                  <span data-txt="Modern History Part 2">Modern History Part 2</span>
                </h3>
                <div className="class-note-title-bar" />
                <p className="class-note-desc">
                  <span data-txt="Study material covering the later phase of the Indian freedom struggle, important movements, revolutionary activities, constitutional developments, and India's independence.">Study material covering the later phase of the Indian freedom struggle, important movements, revolutionary activities, constitutional developments, and India's independence.</span>
                </p>
                <div className="class-note-books-showcase">
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Modern%20India%20History%20Part%202%20English.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Modern History Part 2 English Edition PDF" aria-label="Open Modern History Part 2 English Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-history-p2-en.png" alt="Modern History Part 2 English Edition Class Notes" className="class-note-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Modern%20India%20History%20part%202%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Modern History Part 2 Marathi Edition PDF" aria-label="Open Modern History Part 2 Marathi Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-history-p2-mr.png" alt="Modern History Part 2 Marathi Edition Class Notes" className="class-note-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="class-note-actions">
                  <a href="/assets/pdf/Modern%20India%20History%20Part%202%20English.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View English PDF">View English PDF</span>
                  </a>
                  <a href="/assets/pdf/Modern%20India%20History%20part%202%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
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
              <article className="class-note-card">
                <div className="class-note-card-top">
                  <span className="class-note-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="Class Notes">Class Notes</span>
                  </span>
                  <svg className="class-note-corner-illust" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M10 2v7.31L4.17 18.5A2 2 0 0 0 5.86 21h12.28a2 2 0 0 0 1.69-2.5L14 9.31V2" />
                    <line x1="8.5" y1="2" x2="15.5" y2="2" />
                    <line x1="7" y1="14" x2="17" y2="14" />
                  </svg>
                </div>
                <h3 className="class-note-title">
                  <span data-txt="Physics & Chemistry">Physics & Chemistry</span>
                </h3>
                <div className="class-note-title-bar" />
                <p className="class-note-desc">
                  <span data-txt="Comprehensive study material covering important concepts, fundamentals, scientific principles, chemical reactions, laws, and applications of Physics and Chemistry.">Comprehensive study material covering important concepts, fundamentals, scientific principles, chemical reactions, laws, and applications of Physics and Chemistry.</span>
                </p>
                <div className="class-note-books-showcase">
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Physics%20and%20Chemistry%20English.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Physics & Chemistry English Edition PDF" aria-label="Open Physics & Chemistry English Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-physics-chem-en.png" alt="Physics and Chemistry English Edition Class Notes" className="class-note-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Physics%20and%20chemistry%20Final.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Physics & Chemistry Marathi Edition PDF" aria-label="Open Physics & Chemistry Marathi Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-physics-chem-mr.png" alt="Physics and Chemistry Marathi Edition Class Notes" className="class-note-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="class-note-actions">
                  <a href="/assets/pdf/Physics%20and%20Chemistry%20English.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View English PDF">View English PDF</span>
                  </a>
                  <a href="/assets/pdf/Physics%20and%20chemistry%20Final.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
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
              <article className="class-note-card">
                <div className="class-note-card-top">
                  <span className="class-note-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="Class Notes">Class Notes</span>
                  </span>
                  <svg className="class-note-corner-illust" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 18h6" />
                    <path d="M10 22h4" />
                    <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
                  </svg>
                </div>
                <h3 className="class-note-title">
                  <span data-txt="Reasoning">Reasoning</span>
                </h3>
                <div className="class-note-title-bar" />
                <p className="class-note-desc">
                  <span data-txt="Study material covering verbal and non-verbal reasoning, logical thinking, analytical ability, puzzles, coding-decoding, series, and problem-solving techniques.">Study material covering verbal and non-verbal reasoning, logical thinking, analytical ability, puzzles, coding-decoding, series, and problem-solving techniques.</span>
                </p>
                <div className="class-note-books-showcase">
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Reasoning%20English.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Reasoning English Edition PDF" aria-label="Open Reasoning English Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-reasoning-en.png" alt="Reasoning English Edition Class Notes" className="class-note-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Reasoning%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Reasoning Marathi Edition PDF" aria-label="Open Reasoning Marathi Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-reasoning-mr.png" alt="Reasoning Marathi Edition Class Notes" className="class-note-book-img" loading="lazy" width="546" height="694" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="Marathi Edition">Marathi Edition</span>
                    </div>
                  </div>
                </div>
                <div className="class-note-actions">
                  <a href="/assets/pdf/Reasoning%20English.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View English PDF">View English PDF</span>
                  </a>
                  <a href="/assets/pdf/Reasoning%20Marathi.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn">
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
              <article className="class-note-card">
                <div className="class-note-card-top">
                  <span className="class-note-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    <span data-txt="Class Notes">Class Notes</span>
                  </span>
                  <svg className="class-note-corner-illust" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <h3 className="class-note-title">
                  <span data-txt="Social Reformers">Social Reformers</span>
                </h3>
                <div className="class-note-title-bar" />
                <p className="class-note-desc">
                  <span data-txt="Comprehensive study material covering important Indian and Maharashtra social reformers, their contributions, social movements, organisations, and role in transforming Indian society.">Comprehensive study material covering important Indian and Maharashtra social reformers, their contributions, social movements, organisations, and role in transforming Indian society.</span>
                </p>
                <div className="class-note-books-showcase" style={{"gridTemplateColumns": "1fr", "maxWidth": "175px", "margin": "auto auto 1.35rem"}}>
                  <div className="class-note-book-col">
                    <a href="/assets/pdf/Social%20Reformer%20English.pdf" target="_blank" rel="noopener noreferrer" className="class-note-book-cover-link" title="Open Social Reformers English Edition PDF" aria-label="Open Social Reformers English Edition PDF">
                      <img src="/assets/img/class-material/class-notes-book-social-reformers-en.png" alt="Social Reformers English Edition Class Notes" className="class-note-book-img" loading="lazy" width="552" height="712" decoding="async" />
                    </a>
                    <div className="class-note-edition-pill">
                      <span data-txt="English Edition">English Edition</span>
                    </div>
                  </div>
                </div>
                <div className="class-note-actions" style={{"gridTemplateColumns": "1fr"}}>
                  <a href="/assets/pdf/Social%20Reformer%20English.pdf" target="_blank" rel="noopener noreferrer" className="class-note-pill-btn" style={{"width": "100%"}}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <span data-txt="View English PDF">View English PDF</span>
                  </a>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <div className="section section--large" style={{ marginBottom: '3.5rem' }}>
        <AppPromoBanner />
      </div>

      <MaterialOrderSection
        title="Order Class Material & Test Series"
        description="Connect with our academic library desk to receive study material booklets and diagnostic test papers."
        defaultMaterial="Class Notes (Subjectwise Summaries)"
      />
    </MainLayout>
  );
}
