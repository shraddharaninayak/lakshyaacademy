import React, { useState } from 'react';
import '../styles/success-stories.css';
import MainLayout from '../layouts/MainLayout';
import LightboxModal from '../components/common/LightboxModal';
import { CourseConsultationSection } from '../components/sections/CourseConsultationSection';
import FinalCtaBanner from '../components/common/FinalCtaBanner';
import { useLanguage } from '../context/LanguageContext';

const STORY_CARDS = [
  {
    "index": 0,
    "srcEn": "/assets/img/student-achievements/achievement-01-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-01-mr.jpg",
    "title": "Shrutika Dhatrak",
    "cat": "Maharashtra Engineering Services (MES)"
  },
  {
    "index": 1,
    "srcEn": "/assets/img/student-achievements/achievement-02-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-02-mr.jpg",
    "title": "Ankush Pingle",
    "cat": "Sales Tax Inspector (STI)"
  },
  {
    "index": 2,
    "srcEn": "/assets/img/student-achievements/achievement-03-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-03-mr.jpg",
    "title": "Ankita Wagh",
    "cat": "Maharashtra Engineering Services (MES)"
  },
  {
    "index": 3,
    "srcEn": "/assets/img/student-achievements/achievement-04-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-04-mr.jpg",
    "title": "Shrutika Dhatrak",
    "cat": "Public Works Department (PWD)"
  },
  {
    "index": 4,
    "srcEn": "/assets/img/student-achievements/achievement-05-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-05-mr.jpg",
    "title": "Aakash Kuvara",
    "cat": "Revenue Assistant"
  },
  {
    "index": 5,
    "srcEn": "/assets/img/student-achievements/achievement-06-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-06-mr.jpg",
    "title": "Nikita Binnar",
    "cat": "Revenue Assistant"
  },
  {
    "index": 6,
    "srcEn": "/assets/img/student-achievements/achievement-07-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-07-mr.jpg",
    "title": "Parag Wagh",
    "cat": "Tax Assistant"
  },
  {
    "index": 7,
    "srcEn": "/assets/img/student-achievements/achievement-08-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-08-mr.jpg",
    "title": "Aarti Jadhav",
    "cat": "Senior Clerk, Pune Zilla Parishad"
  },
  {
    "index": 8,
    "srcEn": "/assets/img/student-achievements/achievement-09-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-09-mr.jpg",
    "title": "Bhushan Ahirrao",
    "cat": "Class 2 Enforcement Officer, EPFO"
  },
  {
    "index": 9,
    "srcEn": "/assets/img/student-achievements/achievement-10-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-10-mr.jpg",
    "title": "Nishant Pawar",
    "cat": "Class 1 Officer"
  },
  {
    "index": 10,
    "srcEn": "/assets/img/student-achievements/achievement-11-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-11-mr.jpg",
    "title": "Amol Pokharkar",
    "cat": "Tax Assistant"
  },
  {
    "index": 11,
    "srcEn": "/assets/img/student-achievements/achievement-12-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-12-mr.jpg",
    "title": "Shrutika Dhatrak",
    "cat": "Senior Engineer, PWD"
  },
  {
    "index": 12,
    "srcEn": "/assets/img/student-achievements/achievement-13-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-13-mr.jpg",
    "title": "Sayali Mali",
    "cat": "Technical Officer"
  },
  {
    "index": 13,
    "srcEn": "/assets/img/student-achievements/achievement-14-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-14-mr.jpg",
    "title": "Sudhakar Kore",
    "cat": "Assistant Section Officer, Mantralaya (Rank 1)"
  },
  {
    "index": 14,
    "srcEn": "/assets/img/student-achievements/achievement-15-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-15-mr.jpg",
    "title": "Krishna Dhere",
    "cat": "Revenue Assistant"
  },
  {
    "index": 15,
    "srcEn": "/assets/img/student-achievements/achievement-16-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-16-mr.jpg",
    "title": "Madhukar Jadhav",
    "cat": "Child Development Project Officer (CDPO)"
  },
  {
    "index": 16,
    "srcEn": "/assets/img/student-achievements/achievement-17-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-17-mr.jpg",
    "title": "Nishant Pawar",
    "cat": "Maharashtra Finance & Accounts Officer, Group A"
  },
  {
    "index": 17,
    "srcEn": "/assets/img/student-achievements/achievement-18-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-18-mr.jpg",
    "title": "Sadhana Shendge",
    "cat": "Accounts Clerk"
  },
  {
    "index": 18,
    "srcEn": "/assets/img/student-achievements/achievement-19-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-19-mr.jpg",
    "title": "Chhaya Kshirsagar",
    "cat": "IBPS PO, Bank of Maharashtra"
  },
  {
    "index": 19,
    "srcEn": "/assets/img/student-achievements/achievement-20-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-20-mr.jpg",
    "title": "Nilesh Wagh",
    "cat": "Tax Assessment Officer"
  },
  {
    "index": 20,
    "srcEn": "/assets/img/student-achievements/achievement-21-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-21-mr.jpg",
    "title": "Aarti Jadhav",
    "cat": "Senior Clerk, Kolhapur Municipal Council"
  },
  {
    "index": 21,
    "srcEn": "/assets/img/student-achievements/achievement-22-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-22-mr.jpg",
    "title": "Aboli Salve",
    "cat": "Talathi, Nashik District"
  },
  {
    "index": 22,
    "srcEn": "/assets/img/student-achievements/achievement-23-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-23-mr.jpg",
    "title": "Shraddha Patil",
    "cat": "PWD Junior Engineer"
  },
  {
    "index": 23,
    "srcEn": "/assets/img/student-achievements/achievement-24-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-24-mr.jpg",
    "title": "Shweta Narote",
    "cat": "Forest Guard"
  },
  {
    "index": 24,
    "srcEn": "/assets/img/student-achievements/achievement-25-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-25-mr.jpg",
    "title": "Suraj Kudale",
    "cat": "Teacher, Brihanmumbai Municipal Corporation"
  },
  {
    "index": 25,
    "srcEn": "/assets/img/student-achievements/achievement-26-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-26-mr.jpg",
    "title": "Karunashil Pagare",
    "cat": "SET Qualified"
  },
  {
    "index": 26,
    "srcEn": "/assets/img/student-achievements/achievement-27-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-27-mr.jpg",
    "title": "Dinesh Gole",
    "cat": "Assistant, Public Health Department"
  },
  {
    "index": 27,
    "srcEn": "/assets/img/student-achievements/achievement-28-en.jpg",
    "srcMr": "/assets/img/student-achievements/achievement-28-mr.jpg",
    "title": "Monika Dangle",
    "cat": "Stenographer, Forest Department"
  },
  {
    "index": 28,
    "srcEn": "/Website/Success-stories/12.jpeg",
    "srcMr": "/Website/Success-stories/12.jpeg",
    "title": "Class-1 State Administration Achiever",
    "cat": "MPSC Rajyaseva / State Services"
  },
  {
    "index": 29,
    "srcEn": "/Website/Success-stories/13.jpeg",
    "srcMr": "/Website/Success-stories/13.jpeg",
    "title": "Sales Tax Inspector (STI) Selection",
    "cat": "Combine Group B Cadre"
  },
  {
    "index": 30,
    "srcEn": "/Website/Success-stories/14.jpeg",
    "srcMr": "/Website/Success-stories/14.jpeg",
    "title": "Police Sub-Inspector (PSI) Officer Cadre",
    "cat": "Uniform & Police Services"
  },
  {
    "index": 31,
    "srcEn": "/Website/Success-stories/15.jpeg",
    "srcMr": "/Website/Success-stories/15.jpeg",
    "title": "Assistant Section Officer (ASO) Mantralaya",
    "cat": "Secretariat Administration"
  },
  {
    "index": 32,
    "srcEn": "/Website/Success-stories/16.jpeg",
    "srcMr": "/Website/Success-stories/16.jpeg",
    "title": "Maharashtra Engineering Services (MES)",
    "cat": "Technical Engineering Cadre"
  },
  {
    "index": 33,
    "srcEn": "/Website/Success-stories/17.jpeg",
    "srcMr": "/Website/Success-stories/17.jpeg",
    "title": "Revenue & Tahsildar Administrative Cadre",
    "cat": "State Civil Services"
  },
  {
    "index": 34,
    "srcEn": "/Website/Success-stories/18.jpeg",
    "srcMr": "/Website/Success-stories/18.jpeg",
    "title": "Officer Felicitation by Academic Directors",
    "cat": "Felicitations & Honors"
  },
  {
    "index": 35,
    "srcEn": "/Website/Success-stories/19.jpeg",
    "srcMr": "/Website/Success-stories/19.jpeg",
    "title": "Kar Sahayak (Tax Assistant) Selection",
    "cat": "State Revenue Services"
  },
  {
    "index": 36,
    "srcEn": "/Website/Success-stories/20.jpeg",
    "srcMr": "/Website/Success-stories/20.jpeg",
    "title": "Direct Recruitment & State Merit Ranker",
    "cat": "State Merit Roster"
  },
  {
    "index": 37,
    "srcEn": "/Website/Success-stories/21.jpeg",
    "srcMr": "/Website/Success-stories/21.jpeg",
    "title": "Deputy SP & Police Officer Cadre",
    "cat": "Uniform Services"
  },
  {
    "index": 38,
    "srcEn": "/Website/Success-stories/22.jpeg",
    "srcMr": "/Website/Success-stories/22.jpeg",
    "title": "MPSC Descriptive Mains High Scorer",
    "cat": "MPSC Rajyaseva"
  },
  {
    "index": 39,
    "srcEn": "/Website/Success-stories/23.jpeg",
    "srcMr": "/Website/Success-stories/23.jpeg",
    "title": "Nashik Campus Merit Felicitation",
    "cat": "Felicitations & Honors"
  },
  {
    "index": 40,
    "srcEn": "/assets/img/gallery/1.jpg",
    "srcMr": "/assets/img/gallery/1.jpg",
    "title": "Annual Officer Cadre Felicitation Stage",
    "cat": "Felicitations & Honors"
  },
  {
    "index": 41,
    "srcEn": "/assets/img/gallery/2.jpg",
    "srcMr": "/assets/img/gallery/2.jpg",
    "title": "Intensive Mentorship & Reading Room Cohort",
    "cat": "Mentorship Ecosystem"
  },
  {
    "index": 42,
    "srcEn": "/assets/img/gallery/3.jpg",
    "srcMr": "/assets/img/gallery/3.jpg",
    "title": "Serving Officer Guest Guidance Seminar",
    "cat": "Felicitations & Honors"
  },
  {
    "index": 43,
    "srcEn": "/assets/img/gallery/4.jpg",
    "srcMr": "/assets/img/gallery/4.jpg",
    "title": "Lakshya Achievers Batch Celebration",
    "cat": "Felicitations & Honors"
  },
  {
    "index": 44,
    "srcEn": "/assets/img/gallery/5.jpg",
    "srcMr": "/assets/img/gallery/5.jpg",
    "title": "Administrative Masterclass by Top Rankers",
    "cat": "Felicitations & Honors"
  }
];

export default function SuccessStories() {
  const { lang, t } = useLanguage();
  const [lightboxPos, setLightboxPos] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  const activeStory = lightboxPos !== null ? STORY_CARDS[lightboxPos] : null;
  const activeImg = activeStory ? (lang === 'mr' ? activeStory.srcMr : activeStory.srcEn) : '';
  const activeCaption = activeStory ? `${t(activeStory.title)} — ${t(activeStory.cat)}` : '';
  const counterText = activeStory ? `${lightboxPos + 1} / ${STORY_CARDS.length}` : '';

  return (
    <MainLayout>
      <section className="section-flagship-banner">
        <div className="flagship-banner flagship-banner--success-stories" data-parallax="">
          <picture className="flagship-banner__img flagship-banner__img--success-stories">
            <img className="img-full" src="/assets/img/hero-success-stories.jpg" alt="Lakshya Career Academy Hall of Fame - Selected Officers, Rank Holders, and Merit Felicitation Board" fetchPriority="high" width="1024" height="341" decoding="async" loading="lazy" />
          </picture>
          <div className="flagship-banner__overlay" />
          <span className="flagship-banner__header-txt">
            <span className="pulse-indicator" style={{"marginRight": "6px"}} />
 Merit Roster • Proven Officer Cadre 
          </span>
          <div className="flagship-banner__content txt-colorway-light">
            <h1 className="flagship-banner__title">
              <span data-fit-txt="">HALL OF FAME</span>
            </h1>
          </div>
          <div className="flagship-banner__txt">
            <p className="flagship-banner__txt-col">
500+ Officers In Service
              <br />
State Administration & Police 
            </p>
            <p className="flagship-banner__txt-col">
Authentic Aspirant Journeys
              <br />
15-Day Mentorship Legacy 
            </p>
          </div>
        </div>
      </section>

      <section className="section-text-content pv-large bg-colorway-beige">
        <div className="section section--medium">
          <div className="content txt-center" data-animate="fade">
            <span className="txt-script" style={{"marginBottom": "0.5rem"}}>The Living Proof</span>
            <p style={{"marginBottom": "2rem"}}>
              <span className="h4" style={{"color": "var(--color-slate)", "fontWeight": "500"}}>"Results are not accidents. They are the calculated outcome of daily answer reviews, small batch focus, and unwavering discipline." </span>
            </p>
            <p className="lead">Every year, aspirants from all over Maharashtra arrive at our Pandit Colony campus in Nashik with a singular dream: to serve the state as administrative leaders. Here are authentic testimonials, official merit results, and verified records of candidates who conquered competitive examinations through Lakshya's dedicated guidance. </p>
          </div>
        </div>
      </section>

      <section className="section-stories-grid pv-large bg-colorway-dark-beige" id="results-archive">
        <div className="section section--large">
          <div className="section-header" style={{"textAlign": "center", "marginBottom": "3.5rem"}}>
            <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Official Merit Roster • Proven Results</span>
            <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem"}}>Students Achievements and Success Stories</h2>
            <p className="lead" style={{"maxWidth": "820px", "margin": "0.5rem auto 0 auto", "fontSize": "1.05rem", "lineHeight": "1.6"}}>Celebrating our proud achievers, selected officers, and felicitation ceremonies across Maharashtra State Civil Services, Subordinate Cadres, and Technical Examinations. </p>
          </div>
          <div className="grid grid-3" style={{"gap": "2rem"}} id="storiesGridContainer">
            <article className="story-card" data-category="posters technical" data-img-src="/assets/img/student-achievements/achievement-01-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-01-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-01-mr.jpg" data-img-title="Shrutika Dhatrak" data-img-cat="Maharashtra Engineering Services (MES)" tabIndex="0" role="button" aria-label="View appointment poster for Shrutika Dhatrak" onClick={() => setLightboxPos(0)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(0); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-01-mr.jpg" : "/assets/img/student-achievements/achievement-01-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-01-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-01-mr.jpg" alt="Shrutika Dhatrak - Maharashtra Engineering Services (MES)" className="story-card__img" loading="lazy" width="600" height="485" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Shrutika Dhatrak</h3>
                <p className="story-card__desc">Maharashtra Engineering Services (MES)</p>
              </div>
            </article>
            <article className="story-card" data-category="posters combine" data-img-src="/assets/img/student-achievements/achievement-02-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-02-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-02-mr.jpg" data-img-title="Ankush Pingle" data-img-cat="Sales Tax Inspector (STI)" tabIndex="0" role="button" aria-label="View appointment poster for Ankush Pingle" onClick={() => setLightboxPos(1)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(1); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-02-mr.jpg" : "/assets/img/student-achievements/achievement-02-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-02-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-02-mr.jpg" alt="Ankush Pingle - Sales Tax Inspector (STI)" className="story-card__img" loading="lazy" width="1000" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Ankush Pingle</h3>
                <p className="story-card__desc">Sales Tax Inspector (STI)</p>
              </div>
            </article>
            <article className="story-card" data-category="posters technical" data-img-src="/assets/img/student-achievements/achievement-03-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-03-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-03-mr.jpg" data-img-title="Ankita Wagh" data-img-cat="Maharashtra Engineering Services (MES)" tabIndex="0" role="button" aria-label="View appointment poster for Ankita Wagh" onClick={() => setLightboxPos(2)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(2); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-03-mr.jpg" : "/assets/img/student-achievements/achievement-03-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-03-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-03-mr.jpg" alt="Ankita Wagh - Maharashtra Engineering Services (MES)" className="story-card__img" loading="lazy" width="600" height="485" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Ankita Wagh</h3>
                <p className="story-card__desc">Maharashtra Engineering Services (MES)</p>
              </div>
            </article>
            <article className="story-card" data-category="posters technical" data-img-src="/assets/img/student-achievements/achievement-04-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-04-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-04-mr.jpg" data-img-title="Shrutika Dhatrak" data-img-cat="Public Works Department (PWD)" tabIndex="0" role="button" aria-label="View appointment poster for Shrutika Dhatrak" onClick={() => setLightboxPos(3)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(3); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-04-mr.jpg" : "/assets/img/student-achievements/achievement-04-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-04-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-04-mr.jpg" alt="Shrutika Dhatrak - Public Works Department (PWD)" className="story-card__img" loading="lazy" width="1000" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Shrutika Dhatrak</h3>
                <p className="story-card__desc">Public Works Department (PWD)</p>
              </div>
            </article>
            <article className="story-card" data-category="posters combine" data-img-src="/assets/img/student-achievements/achievement-05-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-05-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-05-mr.jpg" data-img-title="Aakash Kuvara" data-img-cat="Revenue Assistant" tabIndex="0" role="button" aria-label="View appointment poster for Aakash Kuvara" onClick={() => setLightboxPos(4)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(4); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-05-mr.jpg" : "/assets/img/student-achievements/achievement-05-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-05-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-05-mr.jpg" alt="Aakash Kuvara - Revenue Assistant" className="story-card__img" loading="lazy" width="1000" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Aakash Kuvara</h3>
                <p className="story-card__desc">Revenue Assistant</p>
              </div>
            </article>
            <article className="story-card" data-category="posters combine" data-img-src="/assets/img/student-achievements/achievement-06-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-06-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-06-mr.jpg" data-img-title="Nikita Binnar" data-img-cat="Revenue Assistant" tabIndex="0" role="button" aria-label="View appointment poster for Nikita Binnar" onClick={() => setLightboxPos(5)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(5); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-06-mr.jpg" : "/assets/img/student-achievements/achievement-06-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-06-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-06-mr.jpg" alt="Nikita Binnar - Revenue Assistant" className="story-card__img" loading="lazy" width="1000" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Nikita Binnar</h3>
                <p className="story-card__desc">Revenue Assistant</p>
              </div>
            </article>
            <article className="story-card" data-category="posters combine" data-img-src="/assets/img/student-achievements/achievement-07-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-07-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-07-mr.jpg" data-img-title="Parag Wagh" data-img-cat="Tax Assistant" tabIndex="0" role="button" aria-label="View appointment poster for Parag Wagh" onClick={() => setLightboxPos(6)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(6); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-07-mr.jpg" : "/assets/img/student-achievements/achievement-07-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-07-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-07-mr.jpg" alt="Parag Wagh - Tax Assistant" className="story-card__img" loading="lazy" width="600" height="485" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Parag Wagh</h3>
                <p className="story-card__desc">Tax Assistant</p>
              </div>
            </article>
            <article className="story-card" data-category="posters combine" data-img-src="/assets/img/student-achievements/achievement-08-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-08-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-08-mr.jpg" data-img-title="Aarti Jadhav" data-img-cat="Senior Clerk, Pune Zilla Parishad" tabIndex="0" role="button" aria-label="View appointment poster for Aarti Jadhav" onClick={() => setLightboxPos(7)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(7); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-08-mr.jpg" : "/assets/img/student-achievements/achievement-08-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-08-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-08-mr.jpg" alt="Aarti Jadhav - Senior Clerk, Pune Zilla Parishad" className="story-card__img" loading="lazy" width="1000" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Aarti Jadhav</h3>
                <p className="story-card__desc">Senior Clerk, Pune Zilla Parishad</p>
              </div>
            </article>
            <article className="story-card" data-category="posters combine" data-img-src="/assets/img/student-achievements/achievement-09-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-09-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-09-mr.jpg" data-img-title="Bhushan Ahirrao" data-img-cat="Class 2 Enforcement Officer, EPFO" tabIndex="0" role="button" aria-label="View appointment poster for Bhushan Ahirrao" onClick={() => setLightboxPos(8)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(8); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-09-mr.jpg" : "/assets/img/student-achievements/achievement-09-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-09-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-09-mr.jpg" alt="Bhushan Ahirrao - Class 2 Enforcement Officer, EPFO" className="story-card__img" loading="lazy" width="600" height="485" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Bhushan Ahirrao</h3>
                <p className="story-card__desc">Class 2 Enforcement Officer, EPFO</p>
              </div>
            </article>
            <article className="story-card" data-category="posters rajyaseva" data-img-src="/assets/img/student-achievements/achievement-10-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-10-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-10-mr.jpg" data-img-title="Nishant Pawar" data-img-cat="Class 1 Officer" tabIndex="0" role="button" aria-label="View appointment poster for Nishant Pawar" onClick={() => setLightboxPos(9)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(9); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-10-mr.jpg" : "/assets/img/student-achievements/achievement-10-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-10-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-10-mr.jpg" alt="Nishant Pawar - Class 1 Officer" className="story-card__img" loading="lazy" width="600" height="485" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Nishant Pawar</h3>
                <p className="story-card__desc">Class 1 Officer</p>
              </div>
            </article>
            <article className="story-card" data-category="posters combine" data-img-src="/assets/img/student-achievements/achievement-11-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-11-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-11-mr.jpg" data-img-title="Amol Pokharkar" data-img-cat="Tax Assistant" tabIndex="0" role="button" aria-label="View appointment poster for Amol Pokharkar" onClick={() => setLightboxPos(10)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(10); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-11-mr.jpg" : "/assets/img/student-achievements/achievement-11-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-11-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-11-mr.jpg" alt="Amol Pokharkar - Tax Assistant" className="story-card__img" loading="lazy" width="1000" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Amol Pokharkar</h3>
                <p className="story-card__desc">Tax Assistant</p>
              </div>
            </article>
            <article className="story-card" data-category="posters technical" data-img-src="/assets/img/student-achievements/achievement-12-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-12-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-12-mr.jpg" data-img-title="Shrutika Dhatrak" data-img-cat="Senior Engineer, PWD" tabIndex="0" role="button" aria-label="View appointment poster for Shrutika Dhatrak" onClick={() => setLightboxPos(11)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(11); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-12-mr.jpg" : "/assets/img/student-achievements/achievement-12-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-12-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-12-mr.jpg" alt="Shrutika Dhatrak - Senior Engineer, PWD" className="story-card__img" loading="lazy" width="1000" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Shrutika Dhatrak</h3>
                <p className="story-card__desc">Senior Engineer, PWD</p>
              </div>
            </article>
            <article className="story-card" data-category="posters technical" data-img-src="/assets/img/student-achievements/achievement-13-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-13-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-13-mr.jpg" data-img-title="Sayali Mali" data-img-cat="Technical Officer" tabIndex="0" role="button" aria-label="View appointment poster for Sayali Mali" onClick={() => setLightboxPos(12)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(12); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-13-mr.jpg" : "/assets/img/student-achievements/achievement-13-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-13-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-13-mr.jpg" alt="Sayali Mali - Technical Officer" className="story-card__img" loading="lazy" width="1000" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Sayali Mali</h3>
                <p className="story-card__desc">Technical Officer</p>
              </div>
            </article>
            <article className="story-card" data-category="posters combine" data-img-src="/assets/img/student-achievements/achievement-14-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-14-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-14-mr.jpg" data-img-title="Sudhakar Kore" data-img-cat="Assistant Section Officer, Mantralaya (Rank 1)" tabIndex="0" role="button" aria-label="View appointment poster for Sudhakar Kore" onClick={() => setLightboxPos(13)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(13); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-14-mr.jpg" : "/assets/img/student-achievements/achievement-14-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-14-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-14-mr.jpg" alt="Sudhakar Kore - Assistant Section Officer, Mantralaya (Rank 1)" className="story-card__img" loading="lazy" width="1000" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Sudhakar Kore</h3>
                <p className="story-card__desc">Assistant Section Officer, Mantralaya (Rank 1)</p>
              </div>
            </article>
            <article className="story-card" data-category="posters combine" data-img-src="/assets/img/student-achievements/achievement-15-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-15-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-15-mr.jpg" data-img-title="Krishna Dhere" data-img-cat="Revenue Assistant" tabIndex="0" role="button" aria-label="View appointment poster for Krishna Dhere" onClick={() => setLightboxPos(14)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(14); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-15-mr.jpg" : "/assets/img/student-achievements/achievement-15-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-15-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-15-mr.jpg" alt="Krishna Dhere - Revenue Assistant" className="story-card__img" loading="lazy" width="1000" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Krishna Dhere</h3>
                <p className="story-card__desc">Revenue Assistant</p>
              </div>
            </article>
            <article className="story-card" data-category="posters rajyaseva" data-img-src="/assets/img/student-achievements/achievement-16-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-16-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-16-mr.jpg" data-img-title="Madhukar Jadhav" data-img-cat="Child Development Project Officer (CDPO)" tabIndex="0" role="button" aria-label="View appointment poster for Madhukar Jadhav" onClick={() => setLightboxPos(15)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(15); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-16-mr.jpg" : "/assets/img/student-achievements/achievement-16-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-16-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-16-mr.jpg" alt="Madhukar Jadhav - Child Development Project Officer (CDPO)" className="story-card__img" loading="lazy" width="693" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Madhukar Jadhav</h3>
                <p className="story-card__desc">Child Development Project Officer (CDPO)</p>
              </div>
            </article>
            <article className="story-card" data-category="posters rajyaseva" data-img-src="/assets/img/student-achievements/achievement-17-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-17-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-17-mr.jpg" data-img-title="Nishant Pawar" data-img-cat="Maharashtra Finance & Accounts Officer, Group A" tabIndex="0" role="button" aria-label="View appointment poster for Nishant Pawar" onClick={() => setLightboxPos(16)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(16); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-17-mr.jpg" : "/assets/img/student-achievements/achievement-17-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-17-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-17-mr.jpg" alt="Nishant Pawar - Maharashtra Finance & Accounts Officer, Group A" className="story-card__img" loading="lazy" width="1000" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Nishant Pawar</h3>
                <p className="story-card__desc">Maharashtra Finance & Accounts Officer, Group A</p>
              </div>
            </article>
            <article className="story-card" data-category="posters combine" data-img-src="/assets/img/student-achievements/achievement-18-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-18-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-18-mr.jpg" data-img-title="Sadhana Shendge" data-img-cat="Accounts Clerk" tabIndex="0" role="button" aria-label="View appointment poster for Sadhana Shendge" onClick={() => setLightboxPos(17)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(17); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-18-mr.jpg" : "/assets/img/student-achievements/achievement-18-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-18-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-18-mr.jpg" alt="Sadhana Shendge - Accounts Clerk" className="story-card__img" loading="lazy" width="1000" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Sadhana Shendge</h3>
                <p className="story-card__desc">Accounts Clerk</p>
              </div>
            </article>
            <article className="story-card" data-category="posters combine" data-img-src="/assets/img/student-achievements/achievement-19-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-19-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-19-mr.jpg" data-img-title="Chhaya Kshirsagar" data-img-cat="IBPS PO, Bank of Maharashtra" tabIndex="0" role="button" aria-label="View appointment poster for Chhaya Kshirsagar" onClick={() => setLightboxPos(18)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(18); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-19-mr.jpg" : "/assets/img/student-achievements/achievement-19-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-19-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-19-mr.jpg" alt="Chhaya Kshirsagar - IBPS PO, Bank of Maharashtra" className="story-card__img" loading="lazy" width="1000" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Chhaya Kshirsagar</h3>
                <p className="story-card__desc">IBPS PO, Bank of Maharashtra</p>
              </div>
            </article>
            <article className="story-card" data-category="posters combine" data-img-src="/assets/img/student-achievements/achievement-20-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-20-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-20-mr.jpg" data-img-title="Nilesh Wagh" data-img-cat="Tax Assessment Officer" tabIndex="0" role="button" aria-label="View appointment poster for Nilesh Wagh" onClick={() => setLightboxPos(19)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(19); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-20-mr.jpg" : "/assets/img/student-achievements/achievement-20-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-20-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-20-mr.jpg" alt="Nilesh Wagh - Tax Assessment Officer" className="story-card__img" loading="lazy" width="1000" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Nilesh Wagh</h3>
                <p className="story-card__desc">Tax Assessment Officer</p>
              </div>
            </article>
            <article className="story-card" data-category="posters combine" data-img-src="/assets/img/student-achievements/achievement-21-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-21-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-21-mr.jpg" data-img-title="Aarti Jadhav" data-img-cat="Senior Clerk, Kolhapur Municipal Council" tabIndex="0" role="button" aria-label="View appointment poster for Aarti Jadhav" onClick={() => setLightboxPos(20)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(20); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-21-mr.jpg" : "/assets/img/student-achievements/achievement-21-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-21-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-21-mr.jpg" alt="Aarti Jadhav - Senior Clerk, Kolhapur Municipal Council" className="story-card__img" loading="lazy" width="1000" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Aarti Jadhav</h3>
                <p className="story-card__desc">Senior Clerk, Kolhapur Municipal Council</p>
              </div>
            </article>
            <article className="story-card" data-category="posters combine" data-img-src="/assets/img/student-achievements/achievement-22-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-22-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-22-mr.jpg" data-img-title="Aboli Salve" data-img-cat="Talathi, Nashik District" tabIndex="0" role="button" aria-label="View appointment poster for Aboli Salve" onClick={() => setLightboxPos(21)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(21); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-22-mr.jpg" : "/assets/img/student-achievements/achievement-22-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-22-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-22-mr.jpg" alt="Aboli Salve - Talathi, Nashik District" className="story-card__img" loading="lazy" width="1000" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Aboli Salve</h3>
                <p className="story-card__desc">Talathi, Nashik District</p>
              </div>
            </article>
            <article className="story-card" data-category="posters technical" data-img-src="/assets/img/student-achievements/achievement-23-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-23-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-23-mr.jpg" data-img-title="Shraddha Patil" data-img-cat="PWD Junior Engineer" tabIndex="0" role="button" aria-label="View appointment poster for Shraddha Patil" onClick={() => setLightboxPos(22)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(22); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-23-mr.jpg" : "/assets/img/student-achievements/achievement-23-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-23-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-23-mr.jpg" alt="Shraddha Patil - PWD Junior Engineer" className="story-card__img" loading="lazy" width="1000" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Shraddha Patil</h3>
                <p className="story-card__desc">PWD Junior Engineer</p>
              </div>
            </article>
            <article className="story-card" data-category="posters combine" data-img-src="/assets/img/student-achievements/achievement-24-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-24-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-24-mr.jpg" data-img-title="Shweta Narote" data-img-cat="Forest Guard" tabIndex="0" role="button" aria-label="View appointment poster for Shweta Narote" onClick={() => setLightboxPos(23)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(23); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-24-mr.jpg" : "/assets/img/student-achievements/achievement-24-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-24-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-24-mr.jpg" alt="Shweta Narote - Forest Guard" className="story-card__img" loading="lazy" width="1000" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Shweta Narote</h3>
                <p className="story-card__desc">Forest Guard</p>
              </div>
            </article>
            <article className="story-card" data-category="posters combine" data-img-src="/assets/img/student-achievements/achievement-25-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-25-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-25-mr.jpg" data-img-title="Suraj Kudale" data-img-cat="Teacher, Brihanmumbai Municipal Corporation" tabIndex="0" role="button" aria-label="View appointment poster for Suraj Kudale" onClick={() => setLightboxPos(24)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(24); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-25-mr.jpg" : "/assets/img/student-achievements/achievement-25-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-25-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-25-mr.jpg" alt="Suraj Kudale - Teacher, Brihanmumbai Municipal Corporation" className="story-card__img" loading="lazy" width="1000" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Suraj Kudale</h3>
                <p className="story-card__desc">Teacher, Brihanmumbai Municipal Corporation</p>
              </div>
            </article>
            <article className="story-card" data-category="posters combine" data-img-src="/assets/img/student-achievements/achievement-26-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-26-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-26-mr.jpg" data-img-title="Karunashil Pagare" data-img-cat="SET Qualified" tabIndex="0" role="button" aria-label="View appointment poster for Karunashil Pagare" onClick={() => setLightboxPos(25)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(25); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-26-mr.jpg" : "/assets/img/student-achievements/achievement-26-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-26-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-26-mr.jpg" alt="Karunashil Pagare - SET Qualified" className="story-card__img" loading="lazy" width="1000" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Karunashil Pagare</h3>
                <p className="story-card__desc">SET Qualified</p>
              </div>
            </article>
            <article className="story-card" data-category="posters combine" data-img-src="/assets/img/student-achievements/achievement-27-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-27-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-27-mr.jpg" data-img-title="Dinesh Gole" data-img-cat="Assistant, Public Health Department" tabIndex="0" role="button" aria-label="View appointment poster for Dinesh Gole" onClick={() => setLightboxPos(26)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(26); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-27-mr.jpg" : "/assets/img/student-achievements/achievement-27-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-27-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-27-mr.jpg" alt="Dinesh Gole - Assistant, Public Health Department" className="story-card__img" loading="lazy" width="1000" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Dinesh Gole</h3>
                <p className="story-card__desc">Assistant, Public Health Department</p>
              </div>
            </article>
            <article className="story-card" data-category="posters combine" data-img-src="/assets/img/student-achievements/achievement-28-en.jpg" data-img-src-en="/assets/img/student-achievements/achievement-28-en.jpg" data-img-src-mr="/assets/img/student-achievements/achievement-28-mr.jpg" data-img-title="Monika Dangle" data-img-cat="Stenographer, Forest Department" tabIndex="0" role="button" aria-label="View appointment poster for Monika Dangle" onClick={() => setLightboxPos(27)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(27); } }}>
              <div className="story-card__img-wrap">
                <img src={lang === "mr" ? "/assets/img/student-achievements/achievement-28-mr.jpg" : "/assets/img/student-achievements/achievement-28-en.jpg"} data-src-en="/assets/img/student-achievements/achievement-28-en.jpg" data-src-mr="/assets/img/student-achievements/achievement-28-mr.jpg" alt="Monika Dangle - Stenographer, Forest Department" className="story-card__img" loading="lazy" width="1000" height="1000" decoding="async" />
                <span className="story-card__badge">Appointment</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Monika Dangle</h3>
                <p className="story-card__desc">Stenographer, Forest Department</p>
              </div>
            </article>
            <article className="story-card" data-category="rajyaseva" data-img-src="/Website/Success-stories/12.jpeg" data-img-title="Class-1 State Administration Achiever" data-img-cat="MPSC Rajyaseva / State Services" onClick={() => setLightboxPos(28)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(28); } }}>
              <div className="story-card__img-wrap">
                <img src="/Website/Success-stories/12.jpeg" alt="State Civil Services Selection" className="story-card__img" loading="lazy" width="1280" height="1280" decoding="async" />
                <span className="story-card__badge">Class-1 Selection</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">State Administration Officer Selection</h3>
                <p className="story-card__desc">Lakshya Academy candidate qualified for Maharashtra State Administrative Cadre through MPSC Rajyaseva.</p>
              </div>
            </article>
            <article className="story-card" data-category="combine" data-img-src="/Website/Success-stories/13.jpeg" data-img-title="Sales Tax Inspector (STI) Selection" data-img-cat="Combine Group B Cadre" onClick={() => setLightboxPos(29)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(29); } }}>
              <div className="story-card__img-wrap">
                <img src="/Website/Success-stories/13.jpeg" alt="Sales Tax Inspector (STI) Selection" className="story-card__img" loading="lazy" width="1280" height="1280" decoding="async" />
                <span className="story-card__badge">STI Qualified</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Sales Tax Inspector (STI) Merit List</h3>
                <p className="story-card__desc">Successful candidate securing state selection in Finance and Sales Tax administration under Combine Group B.</p>
              </div>
            </article>
            <article className="story-card" data-category="combine" data-img-src="/Website/Success-stories/14.jpeg" data-img-title="Police Sub-Inspector (PSI) Officer Cadre" data-img-cat="Uniform & Police Services" onClick={() => setLightboxPos(30)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(30); } }}>
              <div className="story-card__img-wrap">
                <img src="/Website/Success-stories/14.jpeg" alt="Police Sub-Inspector Cadre" className="story-card__img" loading="lazy" width="1280" height="1280" decoding="async" />
                <span className="story-card__badge">PSI Selected</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Police Sub-Inspector (PSI) Cadre</h3>
                <p className="story-card__desc">Selected officer completing rigorous Prelims, Law Mains, and 100-mark Physical ground coaching at Lakshya.</p>
              </div>
            </article>
            <article className="story-card" data-category="combine" data-img-src="/Website/Success-stories/15.jpeg" data-img-title="Assistant Section Officer (ASO) Mantralaya" data-img-cat="Secretariat Administration" onClick={() => setLightboxPos(31)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(31); } }}>
              <div className="story-card__img-wrap">
                <img src="/Website/Success-stories/15.jpeg" alt="ASO Mantralaya Selection" className="story-card__img" loading="lazy" width="1280" height="1280" decoding="async" />
                <span className="story-card__badge">ASO Mantralaya</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Assistant Section Officer (ASO) Cadre</h3>
                <p className="story-card__desc">Selected for Mantralaya State Secretariat administration following top descriptive scores.</p>
              </div>
            </article>
            <article className="story-card" data-category="technical" data-img-src="/Website/Success-stories/16.jpeg" data-img-title="Maharashtra Engineering Services (MES)" data-img-cat="Technical Engineering Cadre" onClick={() => setLightboxPos(32)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(32); } }}>
              <div className="story-card__img-wrap">
                <img src="/Website/Success-stories/16.jpeg" alt="Maharashtra Engineering Services Selection" className="story-card__img" loading="lazy" width="1280" height="1280" decoding="async" />
                <span className="story-card__badge">MES Class-2</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Maharashtra Engineering Services (MES)</h3>
                <p className="story-card__desc">Qualified for State Public Works & Technical Services cadre through focused technical guidance.</p>
              </div>
            </article>
            <article className="story-card" data-category="rajyaseva" data-img-src="/Website/Success-stories/17.jpeg" data-img-title="Revenue & Tahsildar Administrative Cadre" data-img-cat="State Civil Services" onClick={() => setLightboxPos(33)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(33); } }}>
              <div className="story-card__img-wrap">
                <img src="/Website/Success-stories/17.jpeg" alt="Revenue Department Selection" className="story-card__img" loading="lazy" width="1280" height="1280" decoding="async" />
                <span className="story-card__badge">Revenue Cadre</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Revenue & Tahsildar Merit Selection</h3>
                <p className="story-card__desc">Candidate achieving high rank across GS Papers 1 to 4 and interview board evaluation.</p>
              </div>
            </article>
            <article className="story-card" data-category="felicitation" data-img-src="/Website/Success-stories/18.jpeg" data-img-title="Officer Felicitation by Academic Directors" data-img-cat="Felicitations & Honors" onClick={() => setLightboxPos(34)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(34); } }}>
              <div className="story-card__img-wrap">
                <img src="/Website/Success-stories/18.jpeg" alt="Officer Felicitation Ceremony" className="story-card__img" loading="lazy" width="1280" height="1280" decoding="async" />
                <span className="story-card__badge">Director Felicitation</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Officer Felicitation Ceremony</h3>
                <p className="story-card__desc">Founder directors Atul Nikumbh & Nishant Pawar honoring newly selected civil servant at Nashik campus.</p>
              </div>
            </article>
            <article className="story-card" data-category="combine" data-img-src="/Website/Success-stories/19.jpeg" data-img-title="Kar Sahayak (Tax Assistant) Selection" data-img-cat="State Revenue Services" onClick={() => setLightboxPos(35)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(35); } }}>
              <div className="story-card__img-wrap">
                <img src="/Website/Success-stories/19.jpeg" alt="Tax Assistant Kar Sahayak Selection" className="story-card__img" loading="lazy" width="1280" height="1280" decoding="async" />
                <span className="story-card__badge">Kar Sahayak</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Kar Sahayak (कर सहायक / Tax Assistant)</h3>
                <p className="story-card__desc">Selected in State Tax and Revenue Department with top marks in GS and Marathi-English papers.</p>
              </div>
            </article>
            <article className="story-card" data-category="combine" data-img-src="/Website/Success-stories/20.jpeg" data-img-title="Direct Recruitment & State Merit Ranker" data-img-cat="State Merit Roster" onClick={() => setLightboxPos(36)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(36); } }}>
              <div className="story-card__img-wrap">
                <img src="/Website/Success-stories/20.jpeg" alt="State Merit Roster Selection" className="story-card__img" loading="lazy" width="1280" height="1280" decoding="async" />
                <span className="story-card__badge">Merit Selection</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">State Competitive Merit Selection</h3>
                <p className="story-card__desc">Aspirant securing verified selection in Maharashtra administrative departments.</p>
              </div>
            </article>
            <article className="story-card" data-category="combine" data-img-src="/Website/Success-stories/21.jpeg" data-img-title="Deputy SP & Police Officer Cadre" data-img-cat="Uniform Services" onClick={() => setLightboxPos(37)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(37); } }}>
              <div className="story-card__img-wrap">
                <img src="/Website/Success-stories/21.jpeg" alt="Police Service Achiever" className="story-card__img" loading="lazy" width="1280" height="1280" decoding="async" />
                <span className="story-card__badge">Police Cadre</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Police Service & Uniform Cadre Selection</h3>
                <p className="story-card__desc">Proven result in Maharashtra State Police recruitment through disciplined test evaluation.</p>
              </div>
            </article>
            <article className="story-card" data-category="rajyaseva" data-img-src="/Website/Success-stories/22.jpeg" data-img-title="MPSC Descriptive Mains High Scorer" data-img-cat="MPSC Rajyaseva" onClick={() => setLightboxPos(38)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(38); } }}>
              <div className="story-card__img-wrap">
                <img src="/Website/Success-stories/22.jpeg" alt="Descriptive Mains Qualifier" className="story-card__img" loading="lazy" width="1280" height="1280" decoding="async" />
                <span className="story-card__badge">Mains Qualifier</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">MPSC Descriptive Mains High Scorer</h3>
                <p className="story-card__desc">Candidate mastering daily answer review cycles to score top marks in written descriptive papers.</p>
              </div>
            </article>
            <article className="story-card" data-category="felicitation" data-img-src="/Website/Success-stories/23.jpeg" data-img-title="Nashik Campus Merit Felicitation" data-img-cat="Felicitations & Honors" onClick={() => setLightboxPos(39)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(39); } }}>
              <div className="story-card__img-wrap">
                <img src="/Website/Success-stories/23.jpeg" alt="Pandit Colony Merit Felicitation" className="story-card__img" loading="lazy" width="1280" height="1280" decoding="async" />
                <span className="story-card__badge">Merit Felicitation</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Merit Felicitation at Pandit Colony</h3>
                <p className="story-card__desc">Celebrating candidate appointments with faculty mentors, parents, and fellow aspirants.</p>
              </div>
            </article>
            <article className="story-card" data-category="felicitation" data-img-src="/assets/img/gallery/1.jpg" data-img-title="Annual Officer Cadre Felicitation Stage" data-img-cat="Felicitations & Honors" onClick={() => setLightboxPos(40)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(40); } }}>
              <div className="story-card__img-wrap">
                <img src="/assets/img/gallery/1.jpg" alt="Officer Felicitation Ceremony Stage" className="story-card__img" loading="lazy" width="600" height="485" decoding="async" />
                <span className="story-card__badge">Grand Felicitation</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Grand Officer Felicitation Ceremony</h3>
                <p className="story-card__desc">Annual stage ceremony honoring batch rank holders across Class-1, Class-2, and Police services.</p>
              </div>
            </article>
            <article className="story-card" data-category="technical" data-img-src="/assets/img/gallery/2.jpg" data-img-title="Intensive Mentorship & Reading Room Cohort" data-img-cat="Mentorship Ecosystem" onClick={() => setLightboxPos(41)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(41); } }}>
              <div className="story-card__img-wrap">
                <img src="/assets/img/gallery/2.jpg" alt="Lakshya Reading Room Success Ecosystem" className="story-card__img" loading="lazy" width="600" height="485" decoding="async" />
                <span className="story-card__badge">Study Ecosystem</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Intensive Study & Answer Review Cohort</h3>
                <p className="story-card__desc">Quiet, focused library environment where aspirants prepare for state competitive ranks.</p>
              </div>
            </article>
            <article className="story-card" data-category="felicitation" data-img-src="/assets/img/gallery/3.jpg" data-img-title="Serving Officer Guest Guidance Seminar" data-img-cat="Felicitations & Honors" onClick={() => setLightboxPos(42)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(42); } }}>
              <div className="story-card__img-wrap">
                <img src="/assets/img/gallery/3.jpg" alt="Serving Officer Guidance Seminar" className="story-card__img" loading="lazy" width="600" height="485" decoding="async" />
                <span className="story-card__badge">Officer Guidance</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Serving Officer Mentorship Seminar</h3>
                <p className="story-card__desc">Selected alumni returning to guide the next generation of Maharashtra civil service leaders.</p>
              </div>
            </article>
            <article className="story-card" data-category="felicitation" data-img-src="/assets/img/gallery/4.jpg" data-img-title="Lakshya Achievers Batch Celebration" data-img-cat="Felicitations & Honors" onClick={() => setLightboxPos(43)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(43); } }}>
              <div className="story-card__img-wrap">
                <img src="/assets/img/gallery/4.jpg" alt="Achievers Batch Felicitation" className="story-card__img" loading="lazy" width="600" height="485" decoding="async" />
                <span className="story-card__badge">Batch Celebration</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Achievers Batch Felicitation Gathering</h3>
                <p className="story-card__desc">Memorable celebration acknowledging the dedication, discipline, and success of our aspirants.</p>
              </div>
            </article>
            <article className="story-card" data-category="felicitation" data-img-src="/assets/img/gallery/5.jpg" data-img-title="Administrative Masterclass by Top Rankers" data-img-cat="Felicitations & Honors" onClick={() => setLightboxPos(44)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightboxPos(44); } }}>
              <div className="story-card__img-wrap">
                <img src="/assets/img/gallery/5.jpg" alt="Administrative Strategy Masterclass" className="story-card__img" loading="lazy" width="600" height="485" decoding="async" />
                <span className="story-card__badge">Strategy Masterclass</span>
                <span className="story-card__zoom-hint">🔍 Expand</span>
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">Administrative Strategy Masterclass</h3>
                <p className="story-card__desc">Interactive session on Mains paper analysis, question choice, and time management.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section-testimonials-grid pv-large bg-colorway-beige">
        <div className="section section--large">
          <div className="section-header" style={{"textAlign": "center", "marginBottom": "3.5rem"}}>
            <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Candidate Experiences</span>
            <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem"}}>Verified Reviews Across Cadres</h2>
            <p className="lead" style={{"maxWidth": "650px", "margin": "0 auto"}}>Hear directly from candidates who transformed their scores under Atul Nikumbh and Nishant Pawar's mentorship.</p>
          </div>
          <div className="grid grid-3" style={{"gap": "2rem"}}>
            <article className="card-bespoke" style={{"padding": "2.25rem", "background": "#fff", "borderRadius": "8px"}}>
              <div style={{"color": "var(--color-gold)", "fontSize": "2.5rem", "lineHeight": "1", "fontFamily": "var(--font-heading)", "marginBottom": "0.5rem"}}>“</div>
              <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.7", "marginBottom": "1.5rem"}}>"The personalized attention and daily CSAT & GS practice sessions at Lakshya transformed my preparation. Atul Sir's subject analysis and regular motivational mentoring gave me the confidence to secure my selection as Kar Sahayak." </p>
              <div className="alumni-avatar-wrap">
                <img src="/assets/img/testimonials/parag-wagh.jpg" alt="Parag Wagh, Sales Tax Inspector (STI) Rank 28 selected from Lakshya Career Academy Nashik" className="alumni-avatar-img" width="200" height="200" decoding="async" loading="lazy" />
                <div>
                  <strong style={{"color": "var(--color-slate)", "display": "block", "fontSize": "1.05rem"}}>Parag Wagh</strong>
                  <span style={{"fontSize": "0.85rem", "color": "var(--color-primary-burgundy)", "fontWeight": "600"}}>Kar Sahayak (कर सहायक)</span>
                  <span style={{"fontSize": "0.75rem", "color": "var(--color-text-secondary)", "display": "block"}}>State Tax & Revenue Cadre</span>
                </div>
              </div>
            </article>
            <article className="card-bespoke" style={{"padding": "2.25rem", "background": "#fff", "borderRadius": "8px"}}>
              <div style={{"color": "var(--color-gold)", "fontSize": "2.5rem", "lineHeight": "1", "fontFamily": "var(--font-heading)", "marginBottom": "0.5rem"}}>“</div>
              <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.7", "marginBottom": "1.5rem"}}>"The quality of study notes, current affairs analysis, and continuous performance tracking at Lakshya is unmatched. The faculty's guidance helped me stay disciplined and achieve my rank as Special Technical Officer." </p>
              <div className="alumni-avatar-wrap">
                <img src="/assets/img/testimonials/sayali-mali.jpg" alt="Sayali Mali - Special Technical Officer" className="alumni-avatar-img" width="200" height="200" decoding="async" loading="lazy" />
                <div>
                  <strong style={{"color": "var(--color-slate)", "display": "block", "fontSize": "1.05rem"}}>Sayali Mali</strong>
                  <span style={{"fontSize": "0.85rem", "color": "var(--color-primary-burgundy)", "fontWeight": "600"}}>Special Technical Officer</span>
                  <span style={{"fontSize": "0.75rem", "color": "var(--color-text-secondary)", "display": "block"}}>State Technical Services</span>
                </div>
              </div>
            </article>
            <article className="card-bespoke" style={{"padding": "2.25rem", "background": "#fff", "borderRadius": "8px"}}>
              <div style={{"color": "var(--color-gold)", "fontSize": "2.5rem", "lineHeight": "1", "fontFamily": "var(--font-heading)", "marginBottom": "0.5rem"}}>“</div>
              <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.7", "marginBottom": "1.5rem"}}>"The 15-day test evaluation system and direct faculty mentorship gave me the exact analytical depth needed for technical civil services. Lakshya's library and small batch focus are unparalleled in Nashik." </p>
              <div className="alumni-avatar-wrap">
                <img src="/assets/img/testimonials/shrutika-dhatrak.jpg" alt="Shrutika Dhatrak - Selected MES" className="alumni-avatar-img" width="200" height="200" decoding="async" loading="lazy" />
                <div>
                  <strong style={{"color": "var(--color-slate)", "display": "block", "fontSize": "1.05rem"}}>Shrutika Dhatrak</strong>
                  <span style={{"fontSize": "0.85rem", "color": "var(--color-primary-burgundy)", "fontWeight": "600"}}>Selected Officer (MES)</span>
                  <span style={{"fontSize": "0.75rem", "color": "var(--color-text-secondary)", "display": "block"}}>Maharashtra Engineering Services</span>
                </div>
              </div>
            </article>
          </div>
          <div className="testimonials-mobile-carousel" aria-hidden="true">
            <div className="testimonials-track">
              <article className="card-bespoke" style={{"background": "#fff", "borderRadius": "8px"}}>
                <div style={{"color": "var(--color-gold)", "fontSize": "2.5rem", "lineHeight": "1", "fontFamily": "var(--font-heading)", "marginBottom": "0.5rem"}}>"</div>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.7", "marginBottom": "1.5rem"}}>"The personalized attention and daily CSAT & GS practice sessions at Lakshya transformed my preparation. Atul Sir's subject analysis and regular motivational mentoring gave me the confidence to secure my selection as Kar Sahayak." </p>
                <div className="alumni-avatar-wrap">
                  <img src="/assets/img/testimonials/parag-wagh.jpg" alt="Parag Wagh, Sales Tax Inspector (STI) Rank 28 selected from Lakshya Career Academy Nashik" className="alumni-avatar-img" width="200" height="200" decoding="async" loading="lazy" />
                  <div>
                    <strong style={{"color": "var(--color-slate)", "display": "block", "fontSize": "1.05rem"}}>Parag Wagh</strong>
                    <span style={{"fontSize": "0.85rem", "color": "var(--color-primary-burgundy)", "fontWeight": "600"}}>Kar Sahayak (कर सहायक)</span>
                    <span style={{"fontSize": "0.75rem", "color": "var(--color-text-secondary)", "display": "block"}}>State Tax & Revenue Cadre</span>
                  </div>
                </div>
              </article>
              <article className="card-bespoke" style={{"background": "#fff", "borderRadius": "8px"}}>
                <div style={{"color": "var(--color-gold)", "fontSize": "2.5rem", "lineHeight": "1", "fontFamily": "var(--font-heading)", "marginBottom": "0.5rem"}}>"</div>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.7", "marginBottom": "1.5rem"}}>"The quality of study notes, current affairs analysis, and continuous performance tracking at Lakshya is unmatched. The faculty's guidance helped me stay disciplined and achieve my rank as Special Technical Officer." </p>
                <div className="alumni-avatar-wrap">
                  <img src="/assets/img/testimonials/sayali-mali.jpg" alt="Sayali Mali - Special Technical Officer" className="alumni-avatar-img" width="200" height="200" decoding="async" loading="lazy" />
                  <div>
                    <strong style={{"color": "var(--color-slate)", "display": "block", "fontSize": "1.05rem"}}>Sayali Mali</strong>
                    <span style={{"fontSize": "0.85rem", "color": "var(--color-primary-burgundy)", "fontWeight": "600"}}>Special Technical Officer</span>
                    <span style={{"fontSize": "0.75rem", "color": "var(--color-text-secondary)", "display": "block"}}>State Technical Services</span>
                  </div>
                </div>
              </article>
              <article className="card-bespoke" style={{"background": "#fff", "borderRadius": "8px"}}>
                <div style={{"color": "var(--color-gold)", "fontSize": "2.5rem", "lineHeight": "1", "fontFamily": "var(--font-heading)", "marginBottom": "0.5rem"}}>"</div>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.7", "marginBottom": "1.5rem"}}>"The 15-day test evaluation system and direct faculty mentorship gave me the exact analytical depth needed for technical civil services. Lakshya's library and small batch focus are unparalleled in Nashik." </p>
                <div className="alumni-avatar-wrap">
                  <img src="/assets/img/testimonials/shrutika-dhatrak.jpg" alt="Shrutika Dhatrak - Selected MES" className="alumni-avatar-img" width="200" height="200" decoding="async" loading="lazy" />
                  <div>
                    <strong style={{"color": "var(--color-slate)", "display": "block", "fontSize": "1.05rem"}}>Shrutika Dhatrak</strong>
                    <span style={{"fontSize": "0.85rem", "color": "var(--color-primary-burgundy)", "fontWeight": "600"}}>Selected Officer (MES)</span>
                    <span style={{"fontSize": "0.75rem", "color": "var(--color-text-secondary)", "display": "block"}}>Maharashtra Engineering Services</span>
                  </div>
                </div>
              </article>
              <article className="card-bespoke" style={{"background": "#fff", "borderRadius": "8px"}}>
                <div style={{"color": "var(--color-gold)", "fontSize": "2.5rem", "lineHeight": "1", "fontFamily": "var(--font-heading)", "marginBottom": "0.5rem"}}>"</div>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.7", "marginBottom": "1.5rem"}}>"The personalized attention and daily CSAT & GS practice sessions at Lakshya transformed my preparation. Atul Sir's subject analysis and regular motivational mentoring gave me the confidence to secure my selection as Kar Sahayak." </p>
                <div className="alumni-avatar-wrap">
                  <img src="/assets/img/testimonials/parag-wagh.jpg" alt="Parag Wagh, Sales Tax Inspector (STI) Rank 28 selected from Lakshya Career Academy Nashik" className="alumni-avatar-img" width="200" height="200" decoding="async" loading="lazy" />
                  <div>
                    <strong style={{"color": "var(--color-slate)", "display": "block", "fontSize": "1.05rem"}}>Parag Wagh</strong>
                    <span style={{"fontSize": "0.85rem", "color": "var(--color-primary-burgundy)", "fontWeight": "600"}}>Kar Sahayak (कर सहायक)</span>
                    <span style={{"fontSize": "0.75rem", "color": "var(--color-text-secondary)", "display": "block"}}>State Tax & Revenue Cadre</span>
                  </div>
                </div>
              </article>
              <article className="card-bespoke" style={{"background": "#fff", "borderRadius": "8px"}}>
                <div style={{"color": "var(--color-gold)", "fontSize": "2.5rem", "lineHeight": "1", "fontFamily": "var(--font-heading)", "marginBottom": "0.5rem"}}>"</div>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.7", "marginBottom": "1.5rem"}}>"The quality of study notes, current affairs analysis, and continuous performance tracking at Lakshya is unmatched. The faculty's guidance helped me stay disciplined and achieve my rank as Special Technical Officer." </p>
                <div className="alumni-avatar-wrap">
                  <img src="/assets/img/testimonials/sayali-mali.jpg" alt="Sayali Mali - Special Technical Officer" className="alumni-avatar-img" width="200" height="200" decoding="async" loading="lazy" />
                  <div>
                    <strong style={{"color": "var(--color-slate)", "display": "block", "fontSize": "1.05rem"}}>Sayali Mali</strong>
                    <span style={{"fontSize": "0.85rem", "color": "var(--color-primary-burgundy)", "fontWeight": "600"}}>Special Technical Officer</span>
                    <span style={{"fontSize": "0.75rem", "color": "var(--color-text-secondary)", "display": "block"}}>State Technical Services</span>
                  </div>
                </div>
              </article>
              <article className="card-bespoke" style={{"background": "#fff", "borderRadius": "8px"}}>
                <div style={{"color": "var(--color-gold)", "fontSize": "2.5rem", "lineHeight": "1", "fontFamily": "var(--font-heading)", "marginBottom": "0.5rem"}}>"</div>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.7", "marginBottom": "1.5rem"}}>"The 15-day test evaluation system and direct faculty mentorship gave me the exact analytical depth needed for technical civil services. Lakshya's library and small batch focus are unparalleled in Nashik." </p>
                <div className="alumni-avatar-wrap">
                  <img src="/assets/img/testimonials/shrutika-dhatrak.jpg" alt="Shrutika Dhatrak - Selected MES" className="alumni-avatar-img" width="200" height="200" decoding="async" loading="lazy" />
                  <div>
                    <strong style={{"color": "var(--color-slate)", "display": "block", "fontSize": "1.05rem"}}>Shrutika Dhatrak</strong>
                    <span style={{"fontSize": "0.85rem", "color": "var(--color-primary-burgundy)", "fontWeight": "600"}}>Selected Officer (MES)</span>
                    <span style={{"fontSize": "0.75rem", "color": "var(--color-text-secondary)", "display": "block"}}>Maharashtra Engineering Services</span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <CourseConsultationSection
        heading="Start Your Officer Journey"
        description="Book an individual strategy session with founder directors Atul Nikumbh and Nishant Pawar."
        submitLabel="Request Mentorship Call 💬"
      />

      <FinalCtaBanner />

      <LightboxModal
        isOpen={lightboxPos !== null}
        imageSrc={activeImg}
        caption={activeCaption}
        counterText={counterText}
        imageId="storyLightboxImg"
        captionId="storyLightboxCaption"
        counterId="storyLightboxCounter"
        onClose={() => setLightboxPos(null)}
        onPrev={() => setLightboxPos((p) => (p - 1 + STORY_CARDS.length) % STORY_CARDS.length)}
        onNext={() => setLightboxPos((p) => (p + 1) % STORY_CARDS.length)}
      />
    </MainLayout>
  );
}
