import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/about.css';
import MainLayout from '../layouts/MainLayout';
import FinalCtaBanner from '../components/common/FinalCtaBanner';

export default function About() {
  const [activeDirector, setActiveDirector] = useState(null);

  useEffect(() => {
    document.body.style.overflow = activeDirector ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape' && activeDirector) setActiveDirector(null);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [activeDirector]);

  return (
    <MainLayout bodyClassOverride="about-page">
      <section className="section-flagship-banner">
        <div className="flagship-banner flagship-banner--about" data-parallax="">
          <picture className="flagship-banner__img flagship-banner__img--about">
            <img className="img-full flagship-banner__img-about" src="/assets/img/about/about-hero.png" alt="About The Lakshya Career Academy - MPSC Preparation, Education and Public Service in Nashik" fetchPriority="high" width="1024" height="438" decoding="async" />
          </picture>
          <span className="flagship-banner__header-txt">
            <span className="pulse-indicator" style={{"marginRight": "6px"}} />
 Since 2010 • Nashik 
          </span>
          <div className="flagship-banner__content txt-colorway-light">
            <h1 className="flagship-banner__title">
              <span data-fit-txt="">OUR STORY</span>
            </h1>
          </div>
          <div className="flagship-banner__txt">
            <p className="flagship-banner__txt-col">
The Aim & Mission
              <br />
To Increase Maharashtra's Share 
            </p>
            <p className="flagship-banner__txt-col">
15-Day Mentorship
              <br />
Direct Faculty Engagement 
            </p>
          </div>
        </div>
      </section>
      <section className="section pv-large bg-colorway-dark-beige" id="about-intro">
        <div className="section section--large">
          <div className="img-w-txt img-w-txt--align-left">
            <div className="img-w-txt__img">
              <div className="img-w-txt__primary-img">
                <img src="/assets/img/about/1.jpg" alt="Lakshya Career Academy Classroom in Nashik" style={{"borderRadius": "4px", "boxShadow": "0 15px 35px rgba(0,0,0,0.08)"}} width="1280" height="853" decoding="async" loading="lazy" />
              </div>
              <div className="img-w-txt__secondary-img" data-parallax="">
                <img src="/assets/img/gallery/updated/23.JPG" alt="Lakshya batch lecture in session" style={{"borderRadius": "4px", "boxShadow": "0 15px 35px rgba(0,0,0,0.12)", "border": "2px solid var(--color-gold)"}} width="1280" height="853" decoding="async" loading="lazy" />
              </div>
            </div>
            <div className="img-w-txt__txt" data-animate="fade">
              <span className="txt-script" style={{"color": "var(--color-burgundy)", "fontSize": "1.5rem", "display": "block", "marginBottom": "0.35rem"}}>Institutional Heritage</span>
              <h2 style={{"fontSize": "clamp(1.8rem, 2.5vw, 2.3rem)", "lineHeight": "1.2", "color": "var(--color-slate)"}}>About Us </h2>
              <div className="about-intro__body">
                <p className="lead" style={{"fontSize": "1.05rem", "lineHeight": "1.7", "color": "var(--color-text-secondary)"}}>Welcome to Lakshya Career Academy, a leading training institute in Nashik for recruitment examinations conducted by the MPSC. We are committed to helping candidates achieve their goals by providing excellent guidance and resources. </p>
                <p style={{"color": "var(--color-text-secondary)", "lineHeight": "1.7"}}>Our institute prepares students for various competitive examinations, including civil service examinations for posts such as Assistant Commissioner of Police, Deputy Superintendent of Police, Assistant Commissioner of Sales Tax, Tahsildar, Deputy Collector, PSI, STI and ASO. </p>
                <p style={{"color": "var(--color-text-secondary)", "lineHeight": "1.7"}}>We have a team of experienced and knowledgeable teachers who use innovative teaching methods to make learning an enjoyable experience. </p>
                <p style={{"color": "var(--color-text-secondary)", "lineHeight": "1.7"}}>At Lakshya Career Academy, we believe in creating a supportive and motivating learning environment that helps students succeed in their careers. Our comprehensive study material, regular practice tests and individual attention ensure that every student is well prepared for their examinations. </p>
                <p style={{"color": "var(--color-text-secondary)", "lineHeight": "1.7"}}>We take pride in our students’ success and have helped many aspirants fulfil their dream of joining the civil services. Our commitment to excellence and dedication to our students have made us one of Nashik’s most trusted training institutes. </p>
                <p style={{"color": "var(--color-text-secondary)", "lineHeight": "1.7"}}>Whether you are a first-time aspirant or wish to improve your skills, Lakshya Career Academy is the right place for you. Join us and work towards achieving your career ambitions. </p>
              </div>
              <div style={{"display": "flex", "gap": "1rem", "alignItems": "center", "flexWrap": "wrap"}}>
                <a href="#vision-mission" className="btn btn--burgundy btn--regular">
                  <span className="btn__txt">
                    <span className="btn__txt-inner" data-txt="Vision & Mission ↓">Vision & Mission ↓</span>
                  </span>
                </a>
                <a href="#features" className="btn btn--gold btn--regular">
                  <span className="btn__txt">
                    <span className="btn__txt-inner" data-txt="Academy Features ↓">Academy Features ↓</span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section pv-large bg-colorway-beige" id="vision-mission" style={{"paddingTop": "4rem", "paddingBottom": "4rem"}}>
        <div id="vision" style={{"position": "relative", "top": "-80px", "visibility": "hidden"}} />
        <div id="mission" style={{"position": "relative", "top": "-80px", "visibility": "hidden"}} />
        <div id="aim" style={{"position": "relative", "top": "-80px", "visibility": "hidden"}} />
        <div id="pedagogy" style={{"position": "relative", "top": "-80px", "visibility": "hidden"}} />
        <div className="section section--large">
          <div className="txt-center content mb-medium" data-animate="fade">
            <span className="txt-script" style={{"color": "var(--color-burgundy)", "fontSize": "1.5rem"}}>Purpose & Directive</span>
            <h2 style={{"fontSize": "clamp(2rem, 2.8vw, 2.6rem)", "marginBottom": "0.5rem", "color": "var(--color-slate)"}}>Our Vision & Mission</h2>
            <div style={{"width": "60px", "height": "3px", "background": "var(--color-gold)", "margin": "0.75rem auto 0 auto", "borderRadius": "2px"}} />
          </div>
          <div className="grid grid-2" style={{"gap": "2rem", "alignItems": "stretch"}}>
            <div className="aim-box" data-animate="fade" style={{"background": "#FFFFFF", "borderRadius": "8px", "padding": "2.5rem", "boxShadow": "0 10px 30px rgba(0,0,0,0.03)", "borderTop": "4px solid var(--color-burgundy)", "border": "1px solid var(--color-border-subtle)", "display": "flex", "flexDirection": "column", "height": "100%"}}>
              <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "1.25rem", "borderBottom": "1px solid var(--color-border-subtle)", "paddingBottom": "0.75rem"}}>
                <span className="txt-uppercase-cap" style={{"color": "var(--color-burgundy)", "fontWeight": "700"}}>Institutional Purpose</span>
                <span style={{"background": "rgba(139, 30, 30, 0.08)", "color": "var(--color-burgundy)", "fontSize": "0.75rem", "fontWeight": "700", "padding": "0.25rem 0.6rem", "borderRadius": "4px"}}>Vision</span>
              </div>
              <h3 className="h3" style={{"color": "var(--color-slate)", "marginBottom": "1rem", "fontSize": "1.5rem"}}>Our Vision</h3>
              <p className="lead" style={{"fontSize": "1.08rem", "lineHeight": "1.7", "color": "var(--color-slate)", "fontWeight": "600", "marginBottom": "1.25rem"}}>To provide excellent UPSC and MPSC classes and appropriate guidance, and continuously work towards developing knowledgeable and capable administrators. </p>
              <p style={{"color": "var(--color-text-secondary)", "lineHeight": "1.7", "fontSize": "0.95rem", "marginBottom": "1.25rem"}}>Through education, we aim to build a thoughtful and intelligent society and provide quality teaching that improves preparation for competitive examinations. </p>
              <p style={{"color": "var(--color-text-secondary)", "lineHeight": "1.7", "fontSize": "0.95rem", "margin": "0", "marginTop": "auto"}}>We strive to create a supportive environment that enables students to participate more effectively in recruitment processes. </p>
            </div>
            <div className="aim-box" data-animate="fade" style={{"background": "#FFFFFF", "borderRadius": "8px", "padding": "2.5rem", "boxShadow": "0 10px 30px rgba(0,0,0,0.03)", "borderTop": "4px solid var(--color-gold)", "border": "1px solid var(--color-border-subtle)", "display": "flex", "flexDirection": "column", "height": "100%"}}>
              <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "1.25rem", "borderBottom": "1px solid var(--color-border-subtle)", "paddingBottom": "0.75rem"}}>
                <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)", "fontWeight": "700"}}>Strategic Directive</span>
                <span style={{"background": "rgba(197, 160, 89, 0.15)", "color": "var(--color-slate)", "fontSize": "0.75rem", "fontWeight": "700", "padding": "0.25rem 0.6rem", "borderRadius": "4px"}}>Mission</span>
              </div>
              <h3 className="h3" style={{"color": "var(--color-slate)", "marginBottom": "1rem", "fontSize": "1.5rem"}}>Our Mission</h3>
              <p className="lead" style={{"fontSize": "1.08rem", "lineHeight": "1.7", "color": "var(--color-burgundy)", "fontWeight": "600", "marginBottom": "1.25rem"}}>To increase Maharashtra’s participation in the decision-making process. </p>
              <p style={{"color": "var(--color-text-secondary)", "lineHeight": "1.7", "fontSize": "0.95rem", "marginBottom": "1.25rem"}}>The Constitution of India promises a strong and prosperous India and entrusts certain special powers to the administrative services. A capable administrative workforce is needed to exercise and implement these powers effectively. </p>
              <p style={{"color": "var(--color-text-secondary)", "lineHeight": "1.7", "fontSize": "0.95rem", "marginBottom": "1.25rem"}}>Lakshya Career Academy in Nashik brings together people dedicated to training competent administrators who will fulfil their responsibilities towards social development. </p>
              <p style={{"color": "var(--color-text-secondary)", "lineHeight": "1.7", "fontSize": "0.95rem", "margin": "0", "marginTop": "auto"}}>These are people with a spirit of service. Rather than rejecting or ignoring the system of governance, we seek to improve it. </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section pv-large edu-features-section" id="features" style={{"paddingTop": "4.5rem", "paddingBottom": "4.5rem"}}>
        <div className="section section--large">
          <div className="txt-center content mb-medium" data-animate="fade">
            <div style={{"display": "inline-flex", "alignItems": "center", "gap": "0.5rem", "background": "rgba(139, 30, 30, 0.06)", "border": "1px solid rgba(139, 30, 30, 0.15)", "borderRadius": "20px", "padding": "0.35rem 0.95rem", "marginBottom": "0.85rem"}}>
              <span style={{"display": "inline-block", "width": "7px", "height": "7px", "borderRadius": "50%", "background": "var(--color-burgundy)"}} />
              <span style={{"fontSize": "0.76rem", "fontWeight": "700", "textTransform": "uppercase", "letterSpacing": "0.08em", "color": "var(--color-burgundy)"}}>Academic Operating Architecture</span>
            </div>
            <h2 style={{"fontSize": "clamp(2.1rem, 3vw, 2.75rem)", "marginBottom": "0.65rem", "color": "var(--color-slate)", "letterSpacing": "-0.02em"}}>Features of Lakshya Career Academy</h2>
            <p className="lead" style={{"color": "var(--color-text-secondary)", "maxWidth": "780px", "margin": "0 auto", "fontSize": "1.05rem", "lineHeight": "1.65"}}>Comprehensive preparation, personal guidance, and the right learning environment to help aspirants prepare for competitive examinations. </p>
            <div style={{"width": "54px", "height": "3px", "background": "var(--color-gold)", "margin": "1.1rem auto 0 auto", "borderRadius": "2px"}} />
          </div>
          <div className="edu-metrics-strip" data-animate="fade">
            <div className="edu-metric-cell">
              <div className="edu-metric-val">
42
                <sup>Tests</sup>
              </div>
              <div className="edu-metric-label">Structured Test Series</div>
              <div className="edu-metric-sub">Rigorous Prelims & Mains drills</div>
            </div>
            <div className="edu-metric-cell">
              <div className="edu-metric-val">
15
                <sup>Days</sup>
              </div>
              <div className="edu-metric-label">Personal Mentorship</div>
              <div className="edu-metric-sub">Individual progress review cycle</div>
            </div>
            <div className="edu-metric-cell">
              <div className="edu-metric-val">40</div>
              <div className="edu-metric-label">Students per Batch</div>
              <div className="edu-metric-sub">Strict cohort cap for focused learning</div>
            </div>
            <div className="edu-metric-cell">
              <div className="edu-metric-val">120</div>
              <div className="edu-metric-label">Language Passages</div>
              <div className="edu-metric-sub">Translation & Précis exercises</div>
            </div>
            <div className="edu-metric-cell">
              <div className="edu-metric-val">100%</div>
              <div className="edu-metric-label">Free Study Room</div>
              <div className="edu-metric-sub">Academy library & Wi-Fi access included</div>
            </div>
          </div>
          <div className="edu-tracks-grid">
            <div className="edu-track-pillar" data-animate="fade">
              <div className="edu-track-header edu-track-header--burgundy">
                <div className="edu-track-title-wrap">
                  <span className="edu-track-badge-letter edu-track-badge-letter--burgundy">A</span>
                  <div>
                    <h3 className="edu-track-heading">Preparation and Study Support</h3>
                    <span className="edu-track-desc">Curriculum, examination scope, printed notes & rigorous practice</span>
                  </div>
                </div>
                <span className="edu-track-counter">11 Modules</span>
              </div>
              <div className="edu-ledger-list">
                <div className="edu-ledger-item">
                  <span className="edu-ledger-idx">01</span>
                  <div className="edu-ledger-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </div>
                  <div className="edu-ledger-body">
                    <div className="edu-ledger-head">
                      <span className="edu-ledger-name">All Examination Stages</span>
                      <span className="edu-pill edu-pill--slate">Prelims to Interview</span>
                    </div>
                    <p className="edu-ledger-desc">Complete preparation for preliminary examinations, main examinations, interviews, and physical tests. </p>
                  </div>
                </div>
                <div className="edu-ledger-item">
                  <span className="edu-ledger-idx">02</span>
                  <div className="edu-ledger-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="3" width="7" height="7" />
                      <rect x="14" y="3" width="7" height="7" />
                      <rect x="14" y="14" width="7" height="7" />
                      <rect x="3" y="14" width="7" height="7" />
                    </svg>
                  </div>
                  <div className="edu-ledger-body">
                    <div className="edu-ledger-head">
                      <span className="edu-ledger-name">Major Examination Scope</span>
                    </div>
                    <p className="edu-ledger-desc">Preparation for UPSC, State Services, Combined Group B, and Combined Group C examinations. </p>
                  </div>
                </div>
                <div className="edu-ledger-item">
                  <span className="edu-ledger-idx">03</span>
                  <div className="edu-ledger-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                    </svg>
                  </div>
                  <div className="edu-ledger-body">
                    <div className="edu-ledger-head">
                      <span className="edu-ledger-name">Printed & Classroom Notes</span>
                    </div>
                    <p className="edu-ledger-desc">Printed notes for all subjects, supplemented by notes written in class. </p>
                  </div>
                </div>
                <div className="edu-ledger-item edu-ledger-item--highlight">
                  <span className="edu-ledger-idx">04</span>
                  <div className="edu-ledger-icon" style={{"background": "var(--color-burgundy)", "color": "#fff", "borderColor": "var(--color-burgundy)"}}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 14 14" />
                    </svg>
                  </div>
                  <div className="edu-ledger-body">
                    <div className="edu-ledger-head">
                      <span className="edu-ledger-name" style={{"color": "var(--color-burgundy)"}}>Test Series</span>
                      <span className="edu-pill edu-pill--burgundy">★ 42 Tests Series</span>
                    </div>
                    <p className="edu-ledger-desc">Test series comprising 42 tests. </p>
                  </div>
                </div>
                <div className="edu-ledger-item edu-ledger-item--highlight-gold">
                  <span className="edu-ledger-idx">05</span>
                  <div className="edu-ledger-icon edu-ledger-icon--gold" style={{"background": "var(--color-gold)", "color": "var(--color-slate)", "borderColor": "var(--color-gold)"}}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                    </svg>
                  </div>
                  <div className="edu-ledger-body">
                    <div className="edu-ledger-head">
                      <span className="edu-ledger-name">Free Study-Room Access</span>
                      <span className="edu-pill edu-pill--gold">Complimentary Access</span>
                    </div>
                    <p className="edu-ledger-desc">Free study-room access, including free use of the academy’s books during study-room hours. </p>
                  </div>
                </div>
                <div className="edu-ledger-item">
                  <span className="edu-ledger-idx">06</span>
                  <div className="edu-ledger-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                  </div>
                  <div className="edu-ledger-body">
                    <div className="edu-ledger-head">
                      <span className="edu-ledger-name">40 Essays Practice</span>
                      <span className="edu-pill edu-pill--slate">Bilingual</span>
                    </div>
                    <p className="edu-ledger-desc">Practice covering 40 essays in Marathi and English. </p>
                  </div>
                </div>
                <div className="edu-ledger-item">
                  <span className="edu-ledger-idx">07</span>
                  <div className="edu-ledger-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="4 7 4 4 20 4 20 7" />
                      <line x1="9" y1="20" x2="15" y2="20" />
                      <line x1="12" y1="4" x2="12" y2="20" />
                    </svg>
                  </div>
                  <div className="edu-ledger-body">
                    <div className="edu-ledger-head">
                      <span className="edu-ledger-name">Translation & Précis-Writing</span>
                      <span className="edu-pill edu-pill--slate">120 Passages</span>
                    </div>
                    <p className="edu-ledger-desc">Translation and précis-writing practice comprising 120 passages. </p>
                  </div>
                </div>
                <div className="edu-ledger-item">
                  <span className="edu-ledger-idx">08</span>
                  <div className="edu-ledger-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="4" y1="9" x2="20" y2="9" />
                      <line x1="4" y1="15" x2="20" y2="15" />
                      <line x1="10" y1="3" x2="8" y2="21" />
                      <line x1="16" y1="3" x2="14" y2="21" />
                    </svg>
                  </div>
                  <div className="edu-ledger-body">
                    <div className="edu-ledger-head">
                      <span className="edu-ledger-name">Maths & Reasoning Drills</span>
                      <span className="edu-pill edu-pill--slate">≥40 Questions/Ch</span>
                    </div>
                    <p className="edu-ledger-desc">Mathematics and reasoning preparation with at least 40 questions per chapter. </p>
                  </div>
                </div>
                <div className="edu-ledger-item">
                  <span className="edu-ledger-idx">09</span>
                  <div className="edu-ledger-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                      <path d="M18 14h-8" />
                      <path d="M15 18h-5" />
                      <path d="M10 6h8v4h-8V6Z" />
                    </svg>
                  </div>
                  <div className="edu-ledger-body">
                    <div className="edu-ledger-head">
                      <span className="edu-ledger-name">Newspaper-Reading Sessions</span>
                    </div>
                    <p className="edu-ledger-desc">Newspaper-reading sessions. </p>
                  </div>
                </div>
                <div className="edu-ledger-item">
                  <span className="edu-ledger-idx">10</span>
                  <div className="edu-ledger-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                    </svg>
                  </div>
                  <div className="edu-ledger-body">
                    <div className="edu-ledger-head">
                      <span className="edu-ledger-name">Special Lectures on Current Affairs</span>
                    </div>
                    <p className="edu-ledger-desc">Special lectures on current affairs. </p>
                  </div>
                </div>
                <div className="edu-ledger-item">
                  <span className="edu-ledger-idx">11</span>
                  <div className="edu-ledger-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                    </svg>
                  </div>
                  <div className="edu-ledger-body">
                    <div className="edu-ledger-head">
                      <span className="edu-ledger-name">Free Current Affairs Magazine</span>
                      <span className="edu-pill edu-pill--slate">Periodic Issue</span>
                    </div>
                    <p className="edu-ledger-desc">Free current affairs magazine. </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="edu-track-pillar" data-animate="fade">
              <div className="edu-track-header edu-track-header--gold">
                <div className="edu-track-title-wrap">
                  <span className="edu-track-badge-letter edu-track-badge-letter--gold">B</span>
                  <div>
                    <h3 className="edu-track-heading">Individual Guidance and Facilities</h3>
                    <span className="edu-track-desc">Mentorship, small cohorts, infrastructure & personal progress review</span>
                  </div>
                </div>
                <span className="edu-track-counter">10 Modules</span>
              </div>
              <div className="edu-ledger-list">
                <div className="edu-ledger-item edu-ledger-item--highlight-gold">
                  <span className="edu-ledger-idx">12</span>
                  <div className="edu-ledger-icon edu-ledger-icon--gold" style={{"background": "var(--color-gold)", "color": "var(--color-slate)", "borderColor": "var(--color-gold)"}}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="8.5" cy="7" r="4" />
                      <polyline points="17 11 19 13 23 9" />
                    </svg>
                  </div>
                  <div className="edu-ledger-body">
                    <div className="edu-ledger-head">
                      <span className="edu-ledger-name" style={{"color": "var(--color-slate)"}}>Personal Counselling</span>
                      <span className="edu-pill edu-pill--gold">★ Every 15 Days</span>
                    </div>
                    <p className="edu-ledger-desc">Personal counselling, with the teacher personally reviewing students’ study progress every 15 days. </p>
                  </div>
                </div>
                <div className="edu-ledger-item">
                  <span className="edu-ledger-idx">13</span>
                  <div className="edu-ledger-icon" style={{"background": "var(--color-slate)", "color": "#fff", "borderColor": "var(--color-slate)"}}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </div>
                  <div className="edu-ledger-body">
                    <div className="edu-ledger-head">
                      <span className="edu-ledger-name">Capped Batch Size</span>
                      <span className="edu-pill edu-pill--burgundy">Max 40 Students</span>
                    </div>
                    <p className="edu-ledger-desc">Only 40 students per batch. </p>
                  </div>
                </div>
                <div className="edu-ledger-item">
                  <span className="edu-ledger-idx">14</span>
                  <div className="edu-ledger-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                  <div className="edu-ledger-body">
                    <div className="edu-ledger-head">
                      <span className="edu-ledger-name">Subject-Specialist Faculty</span>
                    </div>
                    <p className="edu-ledger-desc">A separate experienced teacher for each subject. </p>
                  </div>
                </div>
                <div className="edu-ledger-item">
                  <span className="edu-ledger-idx">15</span>
                  <div className="edu-ledger-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                      <path d="M1.42 9a16 16 0 0 1 21.16 0" />
                      <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                      <line x1="12" y1="20" x2="12.01" y2="20" />
                    </svg>
                  </div>
                  <div className="edu-ledger-body">
                    <div className="edu-ledger-head">
                      <span className="edu-ledger-name">Free Campus Wi-Fi</span>
                      <span className="edu-pill edu-pill--slate">High-Speed</span>
                    </div>
                    <p className="edu-ledger-desc">Free Wi-Fi. </p>
                  </div>
                </div>
                <div className="edu-ledger-item">
                  <span className="edu-ledger-idx">16</span>
                  <div className="edu-ledger-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </div>
                  <div className="edu-ledger-body">
                    <div className="edu-ledger-head">
                      <span className="edu-ledger-name">Social & Interactive Events</span>
                    </div>
                    <p className="edu-ledger-desc">Social events. </p>
                  </div>
                </div>
                <div className="edu-ledger-item">
                  <span className="edu-ledger-idx">17</span>
                  <div className="edu-ledger-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                  <div className="edu-ledger-body">
                    <div className="edu-ledger-head">
                      <span className="edu-ledger-name">Personality Development</span>
                      <span className="edu-pill edu-pill--slate">Interview Preparedness</span>
                    </div>
                    <p className="edu-ledger-desc">Personality development sessions. </p>
                  </div>
                </div>
                <div className="edu-ledger-item">
                  <span className="edu-ledger-idx">18</span>
                  <div className="edu-ledger-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                  </div>
                  <div className="edu-ledger-body">
                    <div className="edu-ledger-head">
                      <span className="edu-ledger-name">Post-Test Discussion Sessions</span>
                    </div>
                    <p className="edu-ledger-desc">A dedicated discussion session after every test. </p>
                  </div>
                </div>
                <div className="edu-ledger-item">
                  <span className="edu-ledger-idx">19</span>
                  <div className="edu-ledger-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="23 4 23 10 17 10" />
                      <polyline points="1 20 1 14 7 14" />
                      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
                    </svg>
                  </div>
                  <div className="edu-ledger-body">
                    <div className="edu-ledger-head">
                      <span className="edu-ledger-name">Pre-Completion Revision Sessions</span>
                    </div>
                    <p className="edu-ledger-desc">Revision sessions before the batch ends. </p>
                  </div>
                </div>
                <div className="edu-ledger-item edu-ledger-item--highlight">
                  <span className="edu-ledger-idx">20</span>
                  <div className="edu-ledger-icon" style={{"background": "var(--color-burgundy)", "color": "#fff", "borderColor": "var(--color-burgundy)"}}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                    </svg>
                  </div>
                  <div className="edu-ledger-body">
                    <div className="edu-ledger-head">
                      <span className="edu-ledger-name" style={{"color": "var(--color-burgundy)"}}>Answer-Writing Practice</span>
                      <span className="edu-pill edu-pill--burgundy">★ Weekly Drill</span>
                    </div>
                    <p className="edu-ledger-desc">Weekly answer-writing practice covering three to five questions. </p>
                  </div>
                </div>
                <div className="edu-ledger-item">
                  <span className="edu-ledger-idx">21</span>
                  <div className="edu-ledger-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                      <line x1="8" y1="21" x2="16" y2="21" />
                      <line x1="12" y1="17" x2="12" y2="21" />
                    </svg>
                  </div>
                  <div className="edu-ledger-body">
                    <div className="edu-ledger-head">
                      <span className="edu-ledger-name">Digital Classroom Infrastructure</span>
                      <span className="edu-pill edu-pill--slate">AV-Equipped</span>
                    </div>
                    <p className="edu-ledger-desc">Digital classroom. </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="edu-guarantee-bar" data-animate="fade">
            <div className="edu-guarantee-left">
              <div className="edu-guarantee-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <div className="edu-guarantee-text">
                <h4>Committed to Administrative Excellence</h4>
                <p>Every feature is designed to ensure rigorous MPSC and UPSC readiness under personalized faculty supervision.</p>
              </div>
            </div>
            <div style={{"display": "flex", "gap": "0.75rem", "alignItems": "center", "flexWrap": "wrap"}}>
              <a href="#popover-start-your-journey" className="btn btn--small btn--burgundy">
                <span className="btn__txt">
                  <span className="btn__txt-inner" data-txt="Enquire About Admissions">Enquire About Admissions</span>
                </span>
              </a>
              <Link to="/courses" className="btn btn--small btn--subtle">
                <span className="btn__txt">
                  <span className="btn__txt-inner" data-txt="Explore Courses →">Explore Courses →</span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section pv-large bg-colorway-beige" id="directors">
        <div id="faculty" style={{"position": "relative", "top": "-80px", "visibility": "hidden"}} />
        <div className="section section--large">
          <div className="txt-center content mb-medium" data-animate="fade">
            <span className="txt-script" style={{"color": "var(--color-burgundy)", "fontSize": "1.5rem"}}>Academic Leadership</span>
            <h2 style={{"fontSize": "clamp(2rem, 2.8vw, 2.6rem)", "marginBottom": "0.5rem", "color": "var(--color-slate)"}}>Board of Directors</h2>
          </div>
          <div className="directors-grid">
            <div className="director-profile-card" data-animate="fade" role="button" tabIndex={0} onClick={() => setActiveDirector("nishant")} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActiveDirector("nishant"); } }}>
              <div className="director-profile-card__img-wrap">
                <img src="/assets/img/team/teacher3.jpg" alt="Nishant Pawar, Co-Founder and MPSC Faculty Mentor at Lakshya Career Academy Nashik" width="600" height="900" decoding="async" loading="lazy" />
              </div>
              <div className="director-profile-card__body">
                <h3 className="director-profile-card__name">Nishant Pawar</h3>
                <p className="director-profile-card__role">Director • Lakshya Career Academy</p>
                <p className="director-profile-card__intro">Specialist in Macroeconomics, Maharashtra Economic Survey, CSAT aptitude, and logical reasoning. </p>
                <button type="button" className="btn btn--small btn--burgundy director-profile-card__btn" data-director-modal-trigger="nishant" aria-label="View full profile of Nishant Pawar" onClick={(e) => { e.stopPropagation(); setActiveDirector("nishant"); }}>
                  <span className="btn__txt">
                    <span className="btn__txt-inner" data-txt="View Profile →">View Profile →</span>
                  </span>
                </button>
              </div>
            </div>
            <div className="director-profile-card" data-animate="fade" role="button" tabIndex={0} onClick={() => setActiveDirector("atul")} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActiveDirector("atul"); } }}>
              <div className="director-profile-card__img-wrap">
                <img src="/assets/img/team/teacher2.jpg" alt="Atul Shashikant Nikumbh - Director" width="600" height="900" decoding="async" loading="lazy" />
              </div>
              <div className="director-profile-card__body">
                <h3 className="director-profile-card__name">Atul Shashikant Nikumbh</h3>
                <p className="director-profile-card__role">Director • Lakshya Career Academy</p>
                <p className="director-profile-card__intro">Experienced educator with expertise in Economics and Science. </p>
                <button type="button" className="btn btn--small btn--burgundy director-profile-card__btn" data-director-modal-trigger="atul" aria-label="View full profile of Atul Shashikant Nikumbh" onClick={(e) => { e.stopPropagation(); setActiveDirector("atul"); }}>
                  <span className="btn__txt">
                    <span className="btn__txt-inner" data-txt="View Profile →">View Profile →</span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section speciality-section bg-colorway-beige-warm pv-large" id="coaching-highlights">
        <div className="section section--large">
          <div className="txt-center content speciality-header" data-animate="fade">
            <span className="txt-script" style={{"color": "var(--color-burgundy)", "fontSize": "1.5rem"}}>Why Aspirants Choose Lakshya</span>
            <h2 className="speciality-title" style={{"fontSize": "clamp(2rem, 2.8vw, 2.6rem)", "marginBottom": "0.5rem", "color": "var(--color-slate)"}}>Key Highlights of Our Coaching Ecosystem</h2>
            <p className="lead speciality-lead" style={{"maxWidth": "750px", "margin": "0 auto", "color": "var(--color-text-secondary)"}}>Every resource at Lakshya is tailored to remove preparation roadblocks and convert sincere efforts into top administrative ranks. </p>
          </div>
          <div className="speciality-editorial-grid" data-animate="fade">
            <div className="speciality-item">
              <div className="speciality-item__icon-wrap">
                <svg className="speciality-item__icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9" />
                  <path d="M16.375 3.625a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.375 3.625z" />
                </svg>
              </div>
              <div className="speciality-item__body">
                <h3 className="speciality-item__title">Daily Answer Writing Correction</h3>
                <p className="speciality-item__desc">Rigorous daily Mains questions evaluated line-by-line with structural feedback on introduction, body diagrams, and conclusions.</p>
              </div>
            </div>
            <div className="speciality-item">
              <div className="speciality-item__icon-wrap">
                <svg className="speciality-item__icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                  <path d="M18 14h-8" />
                  <path d="M18 18h-8" />
                  <path d="M10 6h8v4h-8z" />
                </svg>
              </div>
              <div className="speciality-item__body">
                <h3 className="speciality-item__title">Daily Editorial & News Digest</h3>
                <p className="speciality-item__desc">Systematic analysis of Indian Express, Loksatta, and Lokrajya with condensed exam-ready bullet points.</p>
              </div>
            </div>
            <div className="speciality-item">
              <div className="speciality-item__icon-wrap">
                <svg className="speciality-item__icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="2" y1="20" x2="22" y2="20" />
                  <line x1="6" y1="9" x2="6" y2="20" />
                  <line x1="10" y1="9" x2="10" y2="20" />
                  <line x1="14" y1="9" x2="14" y2="20" />
                  <line x1="18" y1="9" x2="18" y2="20" />
                  <polygon points="12 2 2 7 22 7 12 2" />
                </svg>
              </div>
              <div className="speciality-item__body">
                <h3 className="speciality-item__title">24x7 Air-Conditioned Library</h3>
                <p className="speciality-item__desc">Peaceful, dedicated study cubicles equipped with 10,000+ reference volumes and high-speed research Wi-Fi.</p>
              </div>
            </div>
            <div className="speciality-item">
              <div className="speciality-item__icon-wrap">
                <svg className="speciality-item__icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="5" r="2" />
                  <path d="M6 21v-4l4-3 1-5 4 2v4" />
                  <path d="M7 11 4 8" />
                  <path d="M13 9 17 6" />
                  <path d="m14 14 3 7" />
                </svg>
              </div>
              <div className="speciality-item__body">
                <h3 className="speciality-item__title">Physical Fitness Guidance (PSI)</h3>
                <p className="speciality-item__desc">Specialized ground training coaches for 100-mark physical exams: 800m running, pull-ups, shot-put, and long jump.</p>
              </div>
            </div>
            <div className="speciality-item">
              <div className="speciality-item__icon-wrap">
                <svg className="speciality-item__icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                  <line x1="12" y1="19" x2="12" y2="22" />
                  <line x1="8" y1="22" x2="16" y2="22" />
                </svg>
              </div>
              <div className="speciality-item__body">
                <h3 className="speciality-item__title">Serving Officer Mock Panels</h3>
                <p className="speciality-item__desc">Interviews conducted by serving IAS, IPS, Deputy Collectors, and Tahasildars with video playback feedback.</p>
              </div>
            </div>
            <div className="speciality-item">
              <div className="speciality-item__icon-wrap">
                <svg className="speciality-item__icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-0.5-5.5Z" />
                  <path d="M8 7h8" />
                  <path d="M8 11h8" />
                  <path d="M8 15h5" />
                </svg>
              </div>
              <div className="speciality-item__body">
                <h3 className="speciality-item__title">12-Year PYQ Topic Breakdown</h3>
                <p className="speciality-item__desc">Comprehensive past papers decomposed by micro-topic with trend analysis and model answers.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section-form-alt bg-colorway-beige pv-large">
        <div className="section section--large">
          <div className="form-alt">
            <div className="form-alt__img">
              <div className="form-alt__img-inner">
                <img src="/Website/Gallary-Photo/4.jpg" alt="Students in discussion at Lakshya Pandit Colony campus" width="1280" height="960" decoding="async" loading="lazy" />
              </div>
            </div>
            <div className="form-alt__main">
              <div className="form-alt__main-txt content">
                <h2>
                  <span className="txt-script">Mentorship Session</span>
                </h2>
                <p>
                  <span className="h3">Speak Directly with Directors</span>
                </p>
              </div>
              <div className="form-alt__main-txt-small">
                <p>Book an in-person or telephonic strategic consultation with Atul Nikumbh, Nishant Pawar, and Pranjal Nikumbh at our Pandit Colony campus in Nashik.</p>
              </div>
              <form className="js-whatsapp-form">
                <div className="form-group-minimal">
                  <input type="text" name="name" className="form-control-minimal" placeholder="Your Full Name *" required />
                </div>
                <div className="form-group-minimal">
                  <input type="tel" name="phone" className="form-control-minimal" placeholder="WhatsApp / Phone Number *" required />
                </div>
                <div className="form-group-minimal">
                  <select name="course" className="form-select-minimal" required>
                    <option value="Rajyaseva Examination (MPSC State Services)">Rajyaseva Examination (State Civil Services)</option>
                    <option value="MPSC Combine Group B (PSI / STI / ASO)">MPSC Combine Group B (PSI / STI / ASO)</option>
                    <option value="PSI Mains & Physical Coaching">PSI Mains & Physical Coaching</option>
                    <option value="Sales Tax Inspector (STI) Mains">Sales Tax Inspector (STI) Mains</option>
                    <option value="ASO Mains Examination">ASO Mains Examination</option>
                    <option value="Saralseva Direct Recruitment">Saralseva Direct Recruitment</option>
                    <option value="Talathi Bharti Examination">Talathi Bharti Examination</option>
                  </select>
                </div>
                <button type="submit" className="btn btn--burgundy btn--regular btn--full" style={{"marginTop": "1rem"}}>
                  <span className="btn__txt">
                    <span className="btn__txt-inner" data-txt="Book Consultation on WhatsApp 💬">Book Consultation on WhatsApp 💬</span>
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-brochure" id="brochure">
        <div className="section section--large">
          <div className="brochure-card" data-animate="fade">
            <div className="brochure-card__watermark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor" width="100%" height="100%">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>
            <div className="brochure-card__grid">
              <div className="brochure-card__content">
                <div className="brochure-badge">
                  <span className="brochure-badge__dot" />
                  <span className="brochure-badge__text">Official Prospectus • PDF Edition</span>
                </div>
                <h2 className="brochure-card__title">Explore Our Academy Brochure </h2>
                <p className="brochure-card__desc">Discover more about Lakshya Career Academy, our courses, examination patterns, teaching facilities, and student achievements. Download our brochure to explore the information in detail. </p>
              </div>
              <div className="brochure-card__actions">
                <a href="/assets/docs/Lakshya_Career_Academy_Brochure.pdf" download="Lakshya_Career_Academy_Brochure.pdf" className="btn brochure-btn brochure-btn--primary">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="brochure-btn__icon">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span className="btn__txt">
                    <span className="btn__txt-inner" data-txt="Download Academy Brochure">Download Academy Brochure</span>
                  </span>
                </a>
                <a href="/assets/docs/Lakshya_Career_Academy_Brochure.pdf" target="_blank" rel="noopener noreferrer" className="btn brochure-btn brochure-btn--secondary">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="brochure-btn__icon">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <span className="btn__txt">
                    <span className="btn__txt-inner" data-txt="View Brochure">View Brochure</span>
                  </span>
                  <span className="brochure-btn__arrow">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner />

      <aside className={`director-modal${activeDirector === "nishant" ? " is-active" : ""}`} id="modal-director-nishant" role="dialog" aria-modal="true" aria-labelledby="modal-title-nishant">
        <div className="director-modal__overlay" onClick={() => setActiveDirector(null)} />
        <div className="director-modal__dialog">
          <header className="director-modal__header">
            <div className="director-modal__header-info">
              <img src="/assets/img/team/teacher3.jpg" alt="Nishant Pawar, Co-Founder and MPSC Faculty Mentor at Lakshya Career Academy Nashik" className="director-modal__avatar" width="600" height="900" decoding="async" loading="lazy" />
              <div>
                <h3 id="modal-title-nishant" className="director-modal__name">Nishant Pawar</h3>
                <span className="director-modal__role">Director • Lakshya Career Academy</span>
              </div>
            </div>
            <button type="button" className="director-modal__close" onClick={() => setActiveDirector(null)} aria-label="Close profile">×</button>
          </header>
          <div className="director-modal__body">
            <p className="director-modal__intro">Specialist in Macroeconomics, Maharashtra Economic Survey, CSAT aptitude, and logical reasoning. </p>
            <h4 className="director-modal__section-title">Professional Achievements</h4>
            <ul className="director-modal__list">
              <li>Maharashtra Finance and Accounts Officer, Group A: 2018.</li>
              <li>Block Development Officer, Group B: 2018.</li>
              <li>Charity Inspector: 2014.</li>
              <li>2014, 2016 and 2017: State Services Main Examination and Interview.</li>
            </ul>
          </div>
        </div>
      </aside>
      <aside className={`director-modal${activeDirector === "atul" ? " is-active" : ""}`} id="modal-director-atul" role="dialog" aria-modal="true" aria-labelledby="modal-title-atul">
        <div className="director-modal__overlay" onClick={() => setActiveDirector(null)} />
        <div className="director-modal__dialog">
          <header className="director-modal__header">
            <div className="director-modal__header-info">
              <img src="/assets/img/team/teacher2.jpg" alt="Atul Shashikant Nikumbh" className="director-modal__avatar" width="600" height="900" decoding="async" loading="lazy" />
              <div>
                <h3 id="modal-title-atul" className="director-modal__name">Atul Shashikant Nikumbh</h3>
                <span className="director-modal__role">Director • Lakshya Career Academy</span>
              </div>
            </div>
            <button type="button" className="director-modal__close" onClick={() => setActiveDirector(null)} aria-label="Close profile">×</button>
          </header>
          <div className="director-modal__body">
            <p className="director-modal__intro">Experienced educator with expertise in Economics and Science. </p>
            <h4 className="director-modal__section-title">Educational Qualifications</h4>
            <ul className="director-modal__list">
              <li>Master of Science in Microbiology.</li>
            </ul>
            <h4 className="director-modal__section-title">Examination Achievements</h4>
            <ul className="director-modal__list">
              <li>2013, 2014, 2015 and 2017: State Services Interview.</li>
              <li>2016 and 2018: State Services Main Examination.</li>
              <li>2014, 2015, 2016 and 2017: UPSC Interview.</li>
              <li>Selected for SID.</li>
              <li>Selected as Assistant Commandant.</li>
              <li>2018: Municipal Council Main Examination.</li>
            </ul>
            <h4 className="director-modal__section-title">Teaching Experience</h4>
            <ul className="director-modal__list">
              <li>Seven years of experience teaching Economics and Science in Nashik, Pune and Mumbai.</li>
            </ul>
          </div>
        </div>
      </aside>
    </MainLayout>
  );
}
