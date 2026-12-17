import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import FinalCtaBanner from '../components/common/FinalCtaBanner';

const HERO_SLIDES = [
  {
    "src": "/assets/img/gallery/updated/18.JPG",
    "alt": "Lakshya Career Academy Classroom Lecture Session",
    "width": "1280",
    "height": "853"
  },
  {
    "src": "/assets/img/gallery/updated/23.JPG",
    "alt": "Aspirants batch studying at Lakshya Career Academy",
    "width": "1280",
    "height": "853"
  },
  {
    "src": "/assets/img/gallery/updated/26.JPG",
    "alt": "MPSC Daily Answer Writing Batch in Session",
    "width": "1280",
    "height": "853"
  },
  {
    "src": "/assets/img/gallery/updated/ganpati-celebration-outdoors.jpg",
    "alt": "Lakshya Career Academy students and faculty celebrating Ganesh festival outdoors",
    "width": "1024",
    "height": "768"
  },
  {
    "src": "/assets/img/gallery/updated/team-photo-indoors.jpg",
    "alt": "Lakshya Career Academy directors, faculty, and mentors team group photograph",
    "width": "900",
    "height": "675"
  }
];

const COURSE_SEARCH_INDEX = ["mpsc rajyaseva examination state services civil services deputy collector dysp flagship ★ flagship program • state services class i & ii cadres prelims + mains + interview mpsc rajyaseva examination comprehensive foundation program for maharashtra civil services officer posts (deputy collector, dysp, tahasildar) covering prelims, 6 mains papers, and mock interview panels. complete 6 mains papers syllabus coverage daily evaluated mains answer writing & mentoring serving & retired officers mock interview panel explore full program → annual academic foundation batch • nashik", "mpsc combine group b joint subordinate cadre psi sti aso joint subordinate psi • sti • aso integrated curriculum mpsc combine group b unified joint preliminary coaching and specialized mains guidance for police sub-inspector, sales tax inspector, and assistant section officer posts with 15-day review cycles. explore course", "psi mains physical coaching police sub inspector criminal law ipc crpc ground drills police cadre law & special acts 100m ground training psi mains & physical specialized coaching for police sub-inspector covering ipc, crpc, evidence act, maharashtra police act, alongside structured 100-mark ground fitness drills and interview boards. explore course", "sales tax inspector sti finance gst economics revenue budget planning taxation & finance economics & gst mains papers 1 & 2 sales tax inspector (sti) targeted mains preparation focusing on maharashtra economy, tax administration, gst jurisprudence, budget analysis, and rigorous answer writing reviews. explore course", "assistant section officer aso mantralaya administration rti secretariat guidelines secretariat cadre mantralaya cadre rti & it acts assistant section officer (aso) focused coaching for mantralaya administrative posts covering indian constitution, rti act 2005, it act, and secretariat manual operating guidelines. explore course", "saralseva direct recruitment bharti tcs ibps clerk typist vanrakshak speed test direct recruitment tcs & ibps pattern 200m speed mastery saralseva direct recruitment structured preparation for state-level direct recruitment exams (clerk/typist, tax assistant, vanrakshak) under tcs and ibps computer-based testing patterns. explore course", "talathi bharti examination revenue department marathi english gk maths reasoning revenue cadre district revenue cadre 4-subject speed tests talathi bharti examination high-yield speed preparation for maharashtra district revenue talathi examinations covering marathi, english, general knowledge, and numerical/logical reasoning. explore course"];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const autoplayRef = useRef(null);

  const startAutoplay = () => {
    if (autoplayRef.current) clearInterval(autoplayRef.current);
    autoplayRef.current = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
  };

  useEffect(() => {
    startAutoplay();
    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, []);

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    startAutoplay();
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    startAutoplay();
  };

  const cleanQuery = searchQuery.trim().toLowerCase();
  const visibleMap = useMemo(
    () => COURSE_SEARCH_INDEX.map((txt) => !cleanQuery || txt.includes(cleanQuery)),
    [cleanQuery]
  );
  const isCardVisible = (idx) => visibleMap[idx] !== false;
  const visibleCount = visibleMap.filter(Boolean).length;

  return (
    <MainLayout>
      <section id="banner-1" className="section-flagship-banner">
        <div className="flagship-banner flagship-banner--home" data-parallax="">
          <div className="flagship-banner__slides" id="hero-slideshow">
            {HERO_SLIDES.map((sl, idx) => (
              <div
                key={sl.src}
                className={`flagship-banner__slide${idx === activeSlide ? ' active' : ''}`}
                style={{ opacity: idx === activeSlide ? 1 : 0, zIndex: idx === activeSlide ? 2 : 1 }}
              >
                <img
                  className="img-full"
                  src={sl.src}
                  alt={sl.alt}
                  width={sl.width}
                  height={sl.height}
                  decoding="async"
                  fetchPriority={idx === 0 ? 'high' : undefined}
                  loading={idx === 0 ? undefined : 'lazy'}
                />
              </div>
            ))}
          </div>
          <div className="flagship-banner__overlay" />
          <button className="hero-nav-arrow hero-nav-arrow--prev" id="hero-prev-btn" onClick={handlePrevSlide} aria-label="Previous Slide">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button className="hero-nav-arrow hero-nav-arrow--next" id="hero-next-btn" onClick={handleNextSlide} aria-label="Next Slide">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
          <div className="flagship-banner__center-brand">
            <h1 className="flagship-banner__title flagship-banner__title--hero" aria-label="LAKSHYA">
              <span className="lakshya-draw-char lakshya-draw-char--script" style={{"--i": "0"}}>L</span>
              <span className="lakshya-draw-char" style={{"--i": "1"}}>A</span>
              <span className="lakshya-draw-char" style={{"--i": "2"}}>K</span>
              <span className="lakshya-draw-char" style={{"--i": "3"}}>S</span>
              <span className="lakshya-draw-char" style={{"--i": "4"}}>H</span>
              <span className="lakshya-draw-char" style={{"--i": "5"}}>Y</span>
              <span className="lakshya-draw-char" style={{"--i": "6"}}>A</span>
            </h1>
            <svg className="lakshya-flourish" viewBox="0 0 520 32" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <defs>
                <lineargradient id="lakshyaGoldBrushGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#C5A059" stopOpacity="0.15" />
                  <stop offset="20%" stopColor="#E5C378" />
                  <stop offset="50%" stopColor="#FFF2CE" />
                  <stop offset="80%" stopColor="#E5C378" />
                  <stop offset="100%" stopColor="#C5A059" stopOpacity="0.25" />
                </lineargradient>
              </defs>
              <path className="lakshya-flourish__path" d="M 12 24 C 130 3, 390 3, 508 20 C 375 10, 145 13, 12 24 Z" fill="url(#lakshyaGoldBrushGrad)" />
            </svg>
            <div className="flagship-banner__subtitle">CAREER ACADEMY • NASHIK</div>
          </div>
          <div className="hero-bottom-bar">
            <div className="hero-bottom__col hero-bottom__col--left">
              <div className="hero-bottom__tagline">
                <span>Focused Discipline</span>
                <span>Personalized Mentoring</span>
                <div className="hero-bottom__tagline-line" />
              </div>
            </div>
            <div className="hero-bottom__col hero-bottom__col--center">
              <a href="#section-courses" className="hero-scroll-indicator" aria-label="Scroll down to explore Lakshya Academy">
                <div className="hero-scroll-mouse">
                  <span className="hero-scroll-wheel" />
                </div>
                <span className="hero-scroll-label">SCROLL TO EXPLORE</span>
              </a>
            </div>
            <div className="hero-bottom__col hero-bottom__col--right">
              <div className="hero-bottom__tagline hero-bottom__tagline--right">
                <span>Modern Strategy</span>
                <span>Admission to Achievement</span>
                <div className="hero-bottom__tagline-line" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="section-courses" className="section-courses-discovery" aria-label="Explore Our Courses">
        <div className="courses-discovery-container">
          <div className="courses-discovery__header" data-animate="fade">
            <div className="courses-discovery__title-group">
              <span className="courses-discovery__badge">Comprehensive Programs</span>
              <h2 className="courses-discovery__title">Explore Our Courses</h2>
              <p className="courses-discovery__subtitle">Choose the right preparation program for your government service career.</p>
            </div>
            <div className="courses-search-box">
              <svg className="courses-search-box__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input type="text" id="courseSearchInput" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="courses-search-box__input" placeholder="Search courses (e.g. MPSC, PSI, Talathi)..." aria-label="Search courses by title, keywords or category" />
              <button type="button" id="courseSearchClear" className="courses-search-box__clear" aria-label="Clear search input" onClick={() => setSearchQuery("")} style={{display: searchQuery ? "flex" : "none"}}>×</button>
            </div>
          </div>
          <div className="courses-discovery-grid" id="coursesGrid" data-animate="fade">
            <article className="course-discovery-card course-discovery-card--featured" data-category="state-services" data-title="mpsc rajyaseva examination state services civil services deputy collector dysp flagship" style={{display: isCardVisible(0) ? "" : "none"}} data-disc-idx="0">
              <div className="course-discovery-card__media">
                <img src="/assets/img/courses/rajyaseva-hero.png" alt="MPSC Rajyaseva Examination Coaching at Lakshya Academy" className="course-discovery-card__img" loading="lazy" width="1024" height="409" decoding="async" />
                <span className="course-discovery-card__badge course-discovery-card__badge--flagship">★ Flagship Program • State Services</span>
              </div>
              <div className="course-discovery-card__body">
                <div className="course-discovery-card__eyebrow">
                  <span className="course-discovery-card__cadre-pill">Class I & II Cadres</span>
                  <span className="course-discovery-card__batch-pill">Prelims + Mains + Interview</span>
                </div>
                <h3 className="course-discovery-card__title">MPSC Rajyaseva Examination</h3>
                <p className="course-discovery-card__desc">Comprehensive foundation program for Maharashtra Civil Services officer posts (Deputy Collector, DySP, Tahasildar) covering Prelims, 6 Mains papers, and mock interview panels. </p>
                <div className="course-discovery-card__pillars">
                  <div className="course-discovery-pillar">
                    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Complete 6 Mains Papers Syllabus Coverage</span>
                  </div>
                  <div className="course-discovery-pillar">
                    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Daily Evaluated Mains Answer Writing & Mentoring</span>
                  </div>
                  <div className="course-discovery-pillar">
                    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Serving & Retired Officers Mock Interview Panel</span>
                  </div>
                </div>
                <div className="course-discovery-card__footer">
                  <Link to="/course-rajyaseva" className="btn btn--burgundy btn--regular course-discovery-card__btn">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Explore Full Program →">Explore Full Program →</span>
                    </span>
                  </Link>
                  <span className="course-discovery-card__meta">Annual Academic Foundation Batch • Nashik</span>
                </div>
              </div>
            </article>
            <article className="course-discovery-card" data-category="combine" data-title="mpsc combine group b joint subordinate cadre psi sti aso" style={{display: isCardVisible(1) ? "" : "none"}} data-disc-idx="1">
              <div className="course-discovery-card__media">
                <img src="/assets/img/courses/combine-group-b-hero.jpg" alt="MPSC Combine Group B and C Test Series and Preparation at Lakshya Academy Nashik" className="course-discovery-card__img" loading="lazy" width="1024" height="576" decoding="async" />
                <span className="course-discovery-card__badge">Joint Subordinate</span>
              </div>
              <div className="course-discovery-card__body">
                <div className="course-discovery-card__specs">
                  <span className="course-discovery-card__spec">PSI • STI • ASO</span>
                  <span className="course-discovery-card__spec">Integrated Curriculum</span>
                </div>
                <h3 className="course-discovery-card__title">MPSC Combine Group B</h3>
                <p className="course-discovery-card__desc">Unified joint preliminary coaching and specialized mains guidance for Police Sub-Inspector, Sales Tax Inspector, and Assistant Section Officer posts with 15-day review cycles. </p>
                <div className="course-discovery-card__footer">
                  <Link to="/course-combine" className="course-discovery-card__link">
                    <span>Explore Course</span>
                    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
            <article className="course-discovery-card" data-category="police combine" data-title="psi mains physical coaching police sub inspector criminal law ipc crpc ground drills" style={{display: isCardVisible(2) ? "" : "none"}} data-disc-idx="2">
              <div className="course-discovery-card__media">
                <img src="/assets/img/courses/psi-mains-physical-hero.png" alt="PSI Mains and Physical Coaching at Lakshya Academy" className="course-discovery-card__img" loading="lazy" width="1024" height="409" decoding="async" />
                <span className="course-discovery-card__badge course-discovery-card__badge--burgundy">Police Cadre</span>
              </div>
              <div className="course-discovery-card__body">
                <div className="course-discovery-card__specs">
                  <span className="course-discovery-card__spec">Law & Special Acts</span>
                  <span className="course-discovery-card__spec">100M Ground Training</span>
                </div>
                <h3 className="course-discovery-card__title">PSI Mains & Physical</h3>
                <p className="course-discovery-card__desc">Specialized coaching for Police Sub-Inspector covering IPC, CrPC, Evidence Act, Maharashtra Police Act, alongside structured 100-mark ground fitness drills and interview boards. </p>
                <div className="course-discovery-card__footer">
                  <Link to="/course-psi" className="course-discovery-card__link">
                    <span>Explore Course</span>
                    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
            <article className="course-discovery-card" data-category="combine" data-title="sales tax inspector sti finance gst economics revenue budget planning" style={{display: isCardVisible(3) ? "" : "none"}} data-disc-idx="3">
              <div className="course-discovery-card__media">
                <img src="/assets/img/courses/sti-hero.png" alt="Sales Tax Inspector STI Coaching at Lakshya Academy" className="course-discovery-card__img" loading="lazy" width="1024" height="436" decoding="async" />
                <span className="course-discovery-card__badge">Taxation & Finance</span>
              </div>
              <div className="course-discovery-card__body">
                <div className="course-discovery-card__specs">
                  <span className="course-discovery-card__spec">Economics & GST</span>
                  <span className="course-discovery-card__spec">Mains Papers 1 & 2</span>
                </div>
                <h3 className="course-discovery-card__title">Sales Tax Inspector (STI)</h3>
                <p className="course-discovery-card__desc">Targeted mains preparation focusing on Maharashtra economy, tax administration, GST jurisprudence, budget analysis, and rigorous answer writing reviews. </p>
                <div className="course-discovery-card__footer">
                  <Link to="/course-sti" className="course-discovery-card__link">
                    <span>Explore Course</span>
                    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
            <article className="course-discovery-card" data-category="combine" data-title="assistant section officer aso mantralaya administration rti secretariat guidelines" style={{display: isCardVisible(4) ? "" : "none"}} data-disc-idx="4">
              <div className="course-discovery-card__media">
                <img src="/assets/img/courses/aso-mains-hero.png" alt="Assistant Section Officer ASO Coaching at Lakshya Academy" className="course-discovery-card__img" loading="lazy" width="1024" height="440" decoding="async" />
                <span className="course-discovery-card__badge">Secretariat Cadre</span>
              </div>
              <div className="course-discovery-card__body">
                <div className="course-discovery-card__specs">
                  <span className="course-discovery-card__spec">Mantralaya Cadre</span>
                  <span className="course-discovery-card__spec">RTI & IT Acts</span>
                </div>
                <h3 className="course-discovery-card__title">Assistant Section Officer (ASO)</h3>
                <p className="course-discovery-card__desc">Focused coaching for Mantralaya administrative posts covering Indian Constitution, RTI Act 2005, IT Act, and Secretariat Manual operating guidelines. </p>
                <div className="course-discovery-card__footer">
                  <Link to="/course-aso" className="course-discovery-card__link">
                    <span>Explore Course</span>
                    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
            <article className="course-discovery-card" data-category="direct-recruitment" data-title="saralseva direct recruitment bharti tcs ibps clerk typist vanrakshak speed test" style={{display: isCardVisible(5) ? "" : "none"}} data-disc-idx="5">
              <div className="course-discovery-card__media">
                <img src="/assets/img/courses/saralseva-bharti-hero.png" alt="Saralseva Direct Recruitment Coaching at Lakshya Academy" className="course-discovery-card__img" loading="lazy" width="1024" height="455" decoding="async" />
                <span className="course-discovery-card__badge">Direct Recruitment</span>
              </div>
              <div className="course-discovery-card__body">
                <div className="course-discovery-card__specs">
                  <span className="course-discovery-card__spec">TCS & IBPS Pattern</span>
                  <span className="course-discovery-card__spec">200M Speed Mastery</span>
                </div>
                <h3 className="course-discovery-card__title">Saralseva Direct Recruitment</h3>
                <p className="course-discovery-card__desc">Structured preparation for state-level direct recruitment exams (Clerk/Typist, Tax Assistant, Vanrakshak) under TCS and IBPS computer-based testing patterns. </p>
                <div className="course-discovery-card__footer">
                  <Link to="/course-saralseva" className="course-discovery-card__link">
                    <span>Explore Course</span>
                    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
            <article className="course-discovery-card" data-category="direct-recruitment" data-title="talathi bharti examination revenue department marathi english gk maths reasoning" style={{display: isCardVisible(6) ? "" : "none"}} data-disc-idx="6">
              <div className="course-discovery-card__media">
                <img src="/assets/img/courses/talathi-bharti-hero.jpg" alt="Talathi Bharti Coaching at Lakshya Academy" className="course-discovery-card__img" loading="lazy" width="1024" height="439" decoding="async" />
                <span className="course-discovery-card__badge course-discovery-card__badge--burgundy">Revenue Cadre</span>
              </div>
              <div className="course-discovery-card__body">
                <div className="course-discovery-card__specs">
                  <span className="course-discovery-card__spec">District Revenue Cadre</span>
                  <span className="course-discovery-card__spec">4-Subject Speed Tests</span>
                </div>
                <h3 className="course-discovery-card__title">Talathi Bharti Examination</h3>
                <p className="course-discovery-card__desc">High-yield speed preparation for Maharashtra District Revenue Talathi examinations covering Marathi, English, General Knowledge, and Numerical/Logical Reasoning. </p>
                <div className="course-discovery-card__footer">
                  <Link to="/course-talathi" className="course-discovery-card__link">
                    <span>Explore Course</span>
                    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
            <div id="courseNoResults" className="courses-no-results" style={{display: visibleCount === 0 ? "block" : "none"}}>
              <h3 className="courses-no-results__title">No Courses Found</h3>
              <p className="courses-no-results__desc">We couldn't find any courses matching your search query. Try searching with another keyword or reset the filter.</p>
              <button type="button" id="courseResetBtn" onClick={() => setSearchQuery("")} className="btn btn--small btn--burgundy">
                <span className="btn__txt">
                  <span className="btn__txt-inner" data-txt="Reset Filters">Reset Filters</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="section-5" className="section section-testimonial-marquee pv-large bg-colorway-beige-warm">
        <div className="txt-center content mb-medium" data-animate="fade">
          <span className="txt-script" style={{"color": "var(--color-burgundy)", "fontSize": "1.5rem"}}>Verified Officer Reviews</span>
          <h2 style={{"fontSize": "clamp(2rem, 2.8vw, 2.6rem)", "marginBottom": "0.5rem", "color": "var(--color-slate)"}}>Success Stories & Testimonials</h2>
          <p className="lead" style={{"maxWidth": "700px", "margin": "0 auto", "color": "var(--color-text-muted)", "fontSize": "1rem"}}>Hear directly from aspirants who transformed their preparation and cleared competitive examinations with Lakshya Career Academy. </p>
        </div>
        <div className="testimonial-marquee-wrapper">
          <div className="testimonial-marquee-track">
            <div className="testimonial-marquee-group">
              <div className="testimonial-card">
                <div className="testimonial-card__header">
                  <img src="/assets/img/testimonials/shrutika-dhatrak.jpg" alt="Shrutika Dhatrak" className="testimonial-card__avatar" width="200" height="200" decoding="async" loading="lazy" />
                  <div className="testimonial-card__info">
                    <h3 className="testimonial-card__name">Shrutika Dhatrak</h3>
                    <span className="testimonial-card__role">Selected Officer • Maharashtra Engineering Services (MES)</span>
                  </div>
                </div>
                <div className="testimonial-card__quote-wrap">
                  <span className="testimonial-card__quote-mark">“</span>
                  <p className="testimonial-card__text">Joining Lakshya Career Academy was the turning point in my competitive exam journey. The 15-day evaluation cycles and personal mentoring by Atul Sir and Nishant Sir provided absolute conceptual clarity. Lakshya's disciplined study environment and small batch size made all the difference in cracking Maharashtra Engineering Services. </p>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="testimonial-card__header">
                  <img src="/assets/img/testimonials/bhushan-ahirrao.jpg" alt="Bhushan Ahirrao" className="testimonial-card__avatar" width="200" height="200" decoding="async" loading="lazy" />
                  <div className="testimonial-card__info">
                    <h3 className="testimonial-card__name">Bhushan Ahirrao</h3>
                    <span className="testimonial-card__role">Selected Officer • Class 2 EPFO (Enforcement Officer)</span>
                  </div>
                </div>
                <div className="testimonial-card__quote-wrap">
                  <span className="testimonial-card__quote-mark">“</span>
                  <p className="testimonial-card__text">The structured answer writing guidance, mock interview sessions, and up-to-date study material at Lakshya Academy gave me the competitive edge. The directors personally reviewed my test papers and helped refine my strategy to clear the Class 2 EPFO examination. </p>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="testimonial-card__header">
                  <img src="/assets/img/testimonials/ankita-wagh.jpg" alt="Ankita Wagh, Assistant Section Officer (ASO) selected from Lakshya Career Academy Nashik" className="testimonial-card__avatar" width="200" height="200" decoding="async" loading="lazy" />
                  <div className="testimonial-card__info">
                    <h3 className="testimonial-card__name">Ankita Wagh</h3>
                    <span className="testimonial-card__role">Selected Officer • Maharashtra Engineering Services (MES)</span>
                  </div>
                </div>
                <div className="testimonial-card__quote-wrap">
                  <span className="testimonial-card__quote-mark">“</span>
                  <p className="testimonial-card__text">Lakshya Career Academy provides the most dedicated academic ecosystem in Nashik. The faculty members are accessible 24/7 for doubt clearance, and the rigorous test series simulated the real exam conditions with precision. I am deeply grateful for their continuous mentorship. </p>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="testimonial-card__header">
                  <img src="/assets/img/testimonials/parag-wagh.jpg" alt="Parag Wagh, Sales Tax Inspector (STI) Rank 28 selected from Lakshya Career Academy Nashik" className="testimonial-card__avatar" width="200" height="200" decoding="async" loading="lazy" />
                  <div className="testimonial-card__info">
                    <h3 className="testimonial-card__name">Parag Wagh</h3>
                    <span className="testimonial-card__role">Selected Officer • Kar Sahayak (Tax Assistant)</span>
                  </div>
                </div>
                <div className="testimonial-card__quote-wrap">
                  <span className="testimonial-card__quote-mark">“</span>
                  <p className="testimonial-card__text">The personalized attention and daily CSAT & GS practice sessions at Lakshya transformed my preparation. Atul Sir's subject analysis and regular motivational mentoring gave me the confidence to secure my selection as Kar Sahayak. </p>
                </div>
              </div>
            </div>
            <div className="testimonial-marquee-group" aria-hidden="true">
              <div className="testimonial-card">
                <div className="testimonial-card__header">
                  <img src="/assets/img/testimonials/shrutika-dhatrak.jpg" alt="Shrutika Dhatrak" className="testimonial-card__avatar" width="200" height="200" decoding="async" loading="lazy" />
                  <div className="testimonial-card__info">
                    <h3 className="testimonial-card__name">Shrutika Dhatrak</h3>
                    <span className="testimonial-card__role">Selected Officer • Maharashtra Engineering Services (MES)</span>
                  </div>
                </div>
                <div className="testimonial-card__quote-wrap">
                  <span className="testimonial-card__quote-mark">“</span>
                  <p className="testimonial-card__text">Joining Lakshya Career Academy was the turning point in my competitive exam journey. The 15-day evaluation cycles and personal mentoring by Atul Sir and Nishant Sir provided absolute conceptual clarity. Lakshya's disciplined study environment and small batch size made all the difference in cracking Maharashtra Engineering Services. </p>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="testimonial-card__header">
                  <img src="/assets/img/testimonials/bhushan-ahirrao.jpg" alt="Bhushan Ahirrao" className="testimonial-card__avatar" width="200" height="200" decoding="async" loading="lazy" />
                  <div className="testimonial-card__info">
                    <h3 className="testimonial-card__name">Bhushan Ahirrao</h3>
                    <span className="testimonial-card__role">Selected Officer • Class 2 EPFO (Enforcement Officer)</span>
                  </div>
                </div>
                <div className="testimonial-card__quote-wrap">
                  <span className="testimonial-card__quote-mark">“</span>
                  <p className="testimonial-card__text">The structured answer writing guidance, mock interview sessions, and up-to-date study material at Lakshya Academy gave me the competitive edge. The directors personally reviewed my test papers and helped refine my strategy to clear the Class 2 EPFO examination. </p>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="testimonial-card__header">
                  <img src="/assets/img/testimonials/ankita-wagh.jpg" alt="Ankita Wagh, Assistant Section Officer (ASO) selected from Lakshya Career Academy Nashik" className="testimonial-card__avatar" width="200" height="200" decoding="async" loading="lazy" />
                  <div className="testimonial-card__info">
                    <h3 className="testimonial-card__name">Ankita Wagh</h3>
                    <span className="testimonial-card__role">Selected Officer • Maharashtra Engineering Services (MES)</span>
                  </div>
                </div>
                <div className="testimonial-card__quote-wrap">
                  <span className="testimonial-card__quote-mark">“</span>
                  <p className="testimonial-card__text">Lakshya Career Academy provides the most dedicated academic ecosystem in Nashik. The faculty members are accessible 24/7 for doubt clearance, and the rigorous test series simulated the real exam conditions with precision. I am deeply grateful for their continuous mentorship. </p>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="testimonial-card__header">
                  <img src="/assets/img/testimonials/parag-wagh.jpg" alt="Parag Wagh, Sales Tax Inspector (STI) Rank 28 selected from Lakshya Career Academy Nashik" className="testimonial-card__avatar" width="200" height="200" decoding="async" loading="lazy" />
                  <div className="testimonial-card__info">
                    <h3 className="testimonial-card__name">Parag Wagh</h3>
                    <span className="testimonial-card__role">Selected Officer • Kar Sahayak (Tax Assistant)</span>
                  </div>
                </div>
                <div className="testimonial-card__quote-wrap">
                  <span className="testimonial-card__quote-mark">“</span>
                  <p className="testimonial-card__text">The personalized attention and daily CSAT & GS practice sessions at Lakshya transformed my preparation. Atul Sir's subject analysis and regular motivational mentoring gave me the confidence to secure my selection as Kar Sahayak. </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="txt-center" style={{"marginTop": "2.5rem"}}>
          <Link to="/success-stories" className="btn btn--small btn--burgundy">
            <span className="btn__txt">
              <span className="btn__txt-inner" data-txt="View Complete Merit Roster & Success Stories (18+) →">View Complete Merit Roster & Success Stories (18+) →</span>
            </span>
          </Link>
        </div>
      </section>

      <div id="admission-guidance">
        <FinalCtaBanner />
      </div>
    </MainLayout>
  );
}
