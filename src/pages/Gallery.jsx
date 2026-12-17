import React, { useState, useMemo } from 'react';
import '../styles/gallery.css';
import MainLayout from '../layouts/MainLayout';
import LightboxModal from '../components/common/LightboxModal';
import { CourseConsultationSection } from '../components/sections/CourseConsultationSection';
import FinalCtaBanner from '../components/common/FinalCtaBanner';
import { useLanguage } from '../context/LanguageContext';

const GALLERY_ITEMS = [
  {
    "index": 0,
    "category": "classroom",
    "src": "/assets/img/about/1.jpg",
    "title": "Interactive Classroom Session",
    "catLabel": "Classroom & Lectures"
  },
  {
    "index": 1,
    "category": "felicitation",
    "src": "/assets/img/gallery/updated/1.JPG",
    "title": "State Rank Holder Felicitation",
    "catLabel": "Felicitations & Achievers"
  },
  {
    "index": 2,
    "category": "seminars",
    "src": "/assets/img/gallery/updated/15.JPG",
    "title": "Annual MPSC Guidance Seminar",
    "catLabel": "Seminars & Mentorship"
  },
  {
    "index": 3,
    "category": "events",
    "src": "/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.18 PM (3).jpeg",
    "title": "Academy Milestone Celebration",
    "catLabel": "Social Events & Gatherings"
  },
  {
    "index": 4,
    "category": "classroom",
    "src": "/assets/img/gallery/updated/5.JPG",
    "title": "MPSC Concept Mastery Class",
    "catLabel": "Classroom & Lectures"
  },
  {
    "index": 5,
    "category": "felicitation",
    "src": "/assets/img/gallery/updated/9.JPG",
    "title": "Achievers Recognition Ceremony",
    "catLabel": "Felicitations & Achievers"
  },
  {
    "index": 6,
    "category": "seminars",
    "src": "/assets/img/gallery/updated/23.JPG",
    "title": "Aspirant Motivation & Strategy Camp",
    "catLabel": "Seminars & Mentorship"
  },
  {
    "index": 7,
    "category": "events",
    "src": "/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.19 PM (3).jpeg",
    "title": "Social Outreach & Community Gathering",
    "catLabel": "Social Events & Gatherings"
  },
  {
    "index": 8,
    "category": "classroom",
    "src": "/assets/img/gallery/updated/18.JPG",
    "title": "Daily Answer Writing Batch",
    "catLabel": "Classroom & Lectures"
  },
  {
    "index": 9,
    "category": "seminars",
    "src": "/assets/img/gallery/updated/26.JPG",
    "title": "Officer Interactive Seminar",
    "catLabel": "Seminars & Mentorship"
  },
  {
    "index": 10,
    "category": "events",
    "src": "/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.22 PM (1).jpeg",
    "title": "Ganesh Utsav Festive Celebration",
    "catLabel": "Social Events & Gatherings"
  },
  {
    "index": 11,
    "category": "classroom",
    "src": "/Website/Gallary-Photo/2.jpg",
    "title": "General Studies Lecture Session",
    "catLabel": "Classroom & Lectures"
  },
  {
    "index": 12,
    "category": "felicitation",
    "src": "/Website/Gallary-Photo/5.jpeg",
    "title": "Selected Officer Honour Ceremony",
    "catLabel": "Felicitations & Achievers"
  },
  {
    "index": 13,
    "category": "seminars",
    "src": "/Website/Gallary-Photo/4.jpg",
    "title": "State Level Civil Services Guidance",
    "catLabel": "Seminars & Mentorship"
  },
  {
    "index": 14,
    "category": "events",
    "src": "/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.22 PM (2).jpeg",
    "title": "Traditional Academy Festival Gathering",
    "catLabel": "Social Events & Gatherings"
  },
  {
    "index": 15,
    "category": "classroom",
    "src": "/Website/Gallary-Photo/3.jpg",
    "title": "Study Circle & Discussion Group",
    "catLabel": "Classroom & Lectures"
  },
  {
    "index": 16,
    "category": "felicitation",
    "src": "/Website/Gallary-Photo/15.jpg",
    "title": "Officer Trophy & Shawl Presentation",
    "catLabel": "Felicitations & Achievers"
  },
  {
    "index": 17,
    "category": "seminars",
    "src": "/Website/Gallary-Photo/9.jpg",
    "title": "Strategy Roadmap Seminar",
    "catLabel": "Seminars & Mentorship"
  },
  {
    "index": 18,
    "category": "events",
    "src": "/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.22 PM (3).jpeg",
    "title": "Ganpati Visarjan Celebration",
    "catLabel": "Social Events & Gatherings"
  },
  {
    "index": 19,
    "category": "classroom",
    "src": "/Website/Gallary-Photo/6.jpg",
    "title": "Intensive CSAT & Quantitative Class",
    "catLabel": "Classroom & Lectures"
  },
  {
    "index": 20,
    "category": "felicitation",
    "src": "/Website/Gallary-Photo/18.jpg",
    "title": "Award Presentation Ceremony",
    "catLabel": "Felicitations & Achievers"
  },
  {
    "index": 21,
    "category": "seminars",
    "src": "/Website/Gallary-Photo/21.jpg",
    "title": "15-Day Personal Review Session",
    "catLabel": "Seminars & Mentorship"
  },
  {
    "index": 22,
    "category": "events",
    "src": "/assets/img/gallery/11.jpg",
    "title": "Academy Group Activity & Outdoor Session",
    "catLabel": "Social Events & Gatherings"
  },
  {
    "index": 23,
    "category": "classroom",
    "src": "/Website/Gallary-Photo/14.jpg",
    "title": "Law & Constitution Class",
    "catLabel": "Classroom & Lectures"
  },
  {
    "index": 24,
    "category": "felicitation",
    "src": "/Website/Gallary-Photo/46.jpeg",
    "title": "Rank Holders Group Felicitation",
    "catLabel": "Felicitations & Achievers"
  },
  {
    "index": 25,
    "category": "seminars",
    "src": "/Website/Gallary-Photo/40.jpg",
    "title": "Career Orientation Workshop",
    "catLabel": "Seminars & Mentorship"
  },
  {
    "index": 26,
    "category": "events",
    "src": "/assets/img/gallery/13.jpg",
    "title": "Classroom Gathering & Interactive Circle",
    "catLabel": "Social Events & Gatherings"
  },
  {
    "index": 27,
    "category": "classroom",
    "src": "/Website/Gallary-Photo/36.jpg",
    "title": "Subject Specialization Class",
    "catLabel": "Classroom & Lectures"
  },
  {
    "index": 28,
    "category": "felicitation",
    "src": "/Website/Gallary-Photo/53.jpeg",
    "title": "Alumni Officer Felicitation",
    "catLabel": "Alumni Officer Felicitation"
  },
  {
    "index": 29,
    "category": "seminars",
    "src": "/Website/Gallary-Photo/49.jpeg",
    "title": "Interactive Doubts & Strategy Panel",
    "catLabel": "Seminars & Mentorship"
  },
  {
    "index": 30,
    "category": "events",
    "src": "/Website/Gallary-Photo/45.jpeg",
    "title": "Academy Social Assembly",
    "catLabel": "Social Events & Gatherings"
  },
  {
    "index": 31,
    "category": "felicitation",
    "src": "/Website/Gallary-Photo/57.jpeg",
    "title": "Achievement Celebration Stage",
    "catLabel": "Felicitations & Achievers"
  },
  {
    "index": 32,
    "category": "seminars",
    "src": "/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.25 PM.jpeg",
    "title": "Career Guidance Seminar at SVIT",
    "catLabel": "Seminars & Mentorship"
  },
  {
    "index": 33,
    "category": "felicitation",
    "src": "/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.19 PM (1).jpeg",
    "title": "Faculty Felicitation Ceremony",
    "catLabel": "Felicitations & Achievers"
  },
  {
    "index": 34,
    "category": "seminars",
    "src": "/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.26 PM (2).jpeg",
    "title": "Honorary Welcome at College Seminar",
    "catLabel": "Seminars & Mentorship"
  },
  {
    "index": 35,
    "category": "felicitation",
    "src": "/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.19 PM.jpeg",
    "title": "State Exam Achievers Trophies",
    "catLabel": "Felicitations & Achievers"
  },
  {
    "index": 36,
    "category": "seminars",
    "src": "/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.26 PM.jpeg",
    "title": "Institutional Dignitaries & Mentor Meet",
    "catLabel": "Seminars & Mentorship"
  },
  {
    "index": 37,
    "category": "felicitation",
    "src": "/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.22 PM.jpeg",
    "title": "Classroom Student Felicitation",
    "catLabel": "Felicitations & Achievers"
  },
  {
    "index": 38,
    "category": "seminars",
    "src": "/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.27 PM.jpeg",
    "title": "Comprehensive Seminar Highlights at SVIT",
    "catLabel": "Seminars & Mentorship"
  }
];

export default function Gallery() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [lightboxPos, setLightboxPos] = useState(null);

  const visibleItems = useMemo(
    () => (filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((it) => it.category === filter)),
    [filter]
  );

  const openAt = (globalIdx) => {
    const pos = visibleItems.findIndex((it) => it.index === globalIdx);
    setLightboxPos(pos !== -1 ? pos : 0);
  };

  const activeItem = lightboxPos !== null ? visibleItems[lightboxPos] : null;
  const counterText = activeItem ? `${lightboxPos + 1} / ${visibleItems.length}` : '';

  return (
    <MainLayout>
      <section className="section-flagship-banner">
        <div className="flagship-banner flagship-banner--gallery" data-parallax="">
          <picture className="flagship-banner__img flagship-banner__img--gallery">
            <img className="img-full" src="/assets/img/gallery/hero-photo-album.jpg" alt="Lakshya Career Academy Photo Archives - Campus Moments, Classrooms, Seminars, and Felicitations" fetchPriority="high" style={{"objectPosition": "center center"}} width="1024" height="437" decoding="async" loading="lazy" />
          </picture>
          <div className="flagship-banner__overlay" />
          <span className="flagship-banner__header-txt">
            <span className="pulse-indicator" style={{"marginRight": "6px"}} />
 Authentic Archives • Pandit Colony, Nashik 
          </span>
          <div className="flagship-banner__content txt-colorway-light">
            <h1 className="flagship-banner__title">
              <span data-fit-txt="">PHOTO ARCHIVES</span>
            </h1>
          </div>
          <div className="flagship-banner__txt">
            <p className="flagship-banner__txt-col">
Interactive Lecture Halls
              <br />
Focused Cohorts of 30 
            </p>
            <p className="flagship-banner__txt-col">
Officer Felicitations
              <br />
State Level Guidance Seminars 
            </p>
          </div>
        </div>
      </section>

      <section className="section-text-content pv-large bg-colorway-beige">
        <div className="section section--medium">
          <div className="content txt-center" data-animate="fade">
            <span className="txt-script" style={{"marginBottom": "0.5rem"}}>Authentic Academic Life</span>
            <p style={{"marginBottom": "2rem"}}>
              <span className="h4" style={{"color": "var(--color-slate)", "fontWeight": "500"}}>"A disciplined environment creates an extraordinary officer. Experience our actual lecture halls, library sessions, and felicitation stages." </span>
            </p>
            <p className="lead">Located in Pandit Colony, Nashik, The Lakshya Career Academy combines modern pedagogical facilities with an intimate academic atmosphere. Every cohort is capped at 30 students to preserve strict classroom engagement and allow direct mentor interactions with founder directors Atul Nikumbh, Nishant Pawar, and Pranjal Nikumbh. </p>
          </div>
        </div>
      </section>

      <section className="section-gallery-grid pv-large bg-colorway-dark-beige" id="gallery-grid-section">
        <div className="section section--large">
          <div className="section-header" style={{"textAlign": "center", "marginBottom": "3.5rem"}}>
            <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Actual Academy Moments</span>
            <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem"}}>Life Inside Lakshya Academy</h2>
            <div style={{"display": "flex", "justifyContent": "center", "gap": "0.75rem", "flexWrap": "wrap", "marginTop": "2rem"}}>
              <button className="btn btn--small btn--burgundy gallery-filter-btn active" data-gallery-filter="all">All Photos</button>
            </div>
          </div>
          <div className="gallery-photo-grid" id="galleryGridContainer">
            <div className="gallery-photo-item" data-category="classroom" style={{display: filter === "all" || filter === "classroom" ? "block" : "none"}} onClick={() => openAt(0)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(0); } }}>
              <img src="/assets/img/about/1.jpg" alt="Interactive classroom lecture with focused student participation" loading="lazy" className="gallery-photo-img" width="1280" height="853" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="felicitation" style={{display: filter === "all" || filter === "felicitation" ? "block" : "none"}} onClick={() => openAt(1)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(1); } }}>
              <img src="/assets/img/gallery/updated/1.JPG" alt="Honoring successful officers selected for Maharashtra State Administration" loading="lazy" className="gallery-photo-img" width="853" height="1280" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="seminars" style={{display: filter === "all" || filter === "seminars" ? "block" : "none"}} onClick={() => openAt(2)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(2); } }}>
              <img src="/assets/img/gallery/updated/15.JPG" alt="MPSC Classroom Lecture and Class Notes Study at Lakshya Career Academy Nashik" loading="lazy" className="gallery-photo-img" width="853" height="1280" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="events" style={{display: filter === "all" || filter === "events" ? "block" : "none"}} onClick={() => openAt(3)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(3); } }}>
              <img src="/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.18 PM (3).jpeg" alt="Mentors, faculty, and aspirants celebrating academy milestones with festive decorations" loading="lazy" className="gallery-photo-img" width="600" height="485" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="classroom" style={{display: filter === "all" || filter === "classroom" ? "block" : "none"}} onClick={() => openAt(4)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(4); } }}>
              <img src="/assets/img/gallery/updated/5.JPG" alt="Structured subject delivery covering Indian Polity, Economics, and Maharashtra History" loading="lazy" className="gallery-photo-img" width="853" height="1280" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="felicitation" style={{display: filter === "all" || filter === "felicitation" ? "block" : "none"}} onClick={() => openAt(5)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(5); } }}>
              <img src="/assets/img/gallery/updated/9.JPG" alt="Presenting awards and mementos to newly selected officers" loading="lazy" className="gallery-photo-img" width="853" height="1280" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="seminars" style={{display: filter === "all" || filter === "seminars" ? "block" : "none"}} onClick={() => openAt(6)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(6); } }}>
              <img src="/assets/img/gallery/updated/23.JPG" alt="Specialized guidance on exam pressure, time management, and mock test analytics" loading="lazy" className="gallery-photo-img" width="1280" height="853" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="events" style={{display: filter === "all" || filter === "events" ? "block" : "none"}} onClick={() => openAt(7)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(7); } }}>
              <img src="/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.19 PM (3).jpeg" alt="Lakshya Academy volunteers, faculty, and students participating in community student welfare drive" loading="lazy" className="gallery-photo-img" width="600" height="485" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="classroom" style={{display: filter === "all" || filter === "classroom" ? "block" : "none"}} onClick={() => openAt(8)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(8); } }}>
              <img src="/assets/img/gallery/updated/18.JPG" alt="In-class timed descriptive writing with line-by-line faculty feedback" loading="lazy" className="gallery-photo-img" width="1280" height="853" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="seminars" style={{display: filter === "all" || filter === "seminars" ? "block" : "none"}} onClick={() => openAt(9)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(9); } }}>
              <img src="/assets/img/gallery/updated/26.JPG" alt="Direct insights into administrative challenges and interview board expectations" loading="lazy" className="gallery-photo-img" width="1280" height="853" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="events" style={{display: filter === "all" || filter === "events" ? "block" : "none"}} onClick={() => openAt(10)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(10); } }}>
              <img src="/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.22 PM (1).jpeg" alt="Faculty and students in traditional Indian attire celebrating Ganesh Utsav at Lakshya Career Academy" loading="lazy" className="gallery-photo-img" width="1280" height="960" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="classroom" style={{display: filter === "all" || filter === "classroom" ? "block" : "none"}} onClick={() => openAt(11)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(11); } }}>
              <img src="/Website/Gallary-Photo/2.jpg" alt="Comprehensive syllabus mapping with interactive question answering" loading="lazy" className="gallery-photo-img" width="1280" height="960" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="felicitation" style={{display: filter === "all" || filter === "felicitation" ? "block" : "none"}} onClick={() => openAt(12)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(12); } }}>
              <img src="/Website/Gallary-Photo/5.jpeg" alt="Recognizing the outstanding ranks scored by Lakshya students" loading="lazy" className="gallery-photo-img" width="960" height="1280" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="seminars" style={{display: filter === "all" || filter === "seminars" ? "block" : "none"}} onClick={() => openAt(13)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(13); } }}>
              <img src="/Website/Gallary-Photo/4.jpg" alt="Large audience of civil service aspirants attending guidance seminar" loading="lazy" className="gallery-photo-img" width="1280" height="960" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="events" style={{display: filter === "all" || filter === "events" ? "block" : "none"}} onClick={() => openAt(14)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(14); } }}>
              <img src="/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.22 PM (2).jpeg" alt="Male aspirants and faculty mentors in traditional kurtas celebrating Ganesh festival" loading="lazy" className="gallery-photo-img" width="1280" height="960" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="classroom" style={{display: filter === "all" || filter === "classroom" ? "block" : "none"}} onClick={() => openAt(15)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(15); } }}>
              <img src="/Website/Gallary-Photo/3.jpg" alt="Collaborative group debates on Maharashtra government policies and current affairs" loading="lazy" className="gallery-photo-img" width="1280" height="960" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="felicitation" style={{display: filter === "all" || filter === "felicitation" ? "block" : "none"}} onClick={() => openAt(16)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(16); } }}>
              <img src="/Website/Gallary-Photo/15.jpg" alt="Traditional Marathi felicitation ceremony with parents and directors" loading="lazy" className="gallery-photo-img" width="1280" height="960" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="seminars" style={{display: filter === "all" || filter === "seminars" ? "block" : "none"}} onClick={() => openAt(17)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(17); } }}>
              <img src="/Website/Gallary-Photo/9.jpg" alt="Step-by-step milestone planning for civil service aspirants" loading="lazy" className="gallery-photo-img" width="557" height="777" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="events" style={{display: filter === "all" || filter === "events" ? "block" : "none"}} onClick={() => openAt(18)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(18); } }}>
              <img src="/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.22 PM (3).jpeg" alt="Students and faculty mentors gathered outdoors carrying the Ganesha idol during Visarjan ceremony" loading="lazy" className="gallery-photo-img" width="1280" height="960" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="classroom" style={{display: filter === "all" || filter === "classroom" ? "block" : "none"}} onClick={() => openAt(19)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(19); } }}>
              <img src="/Website/Gallary-Photo/6.jpg" alt="Specialized aptitude techniques and short tricks in classroom" loading="lazy" className="gallery-photo-img" width="1280" height="960" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="felicitation" style={{display: filter === "all" || filter === "felicitation" ? "block" : "none"}} onClick={() => openAt(20)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(20); } }}>
              <img src="/Website/Gallary-Photo/18.jpg" alt="Felicitating outstanding test-series performers and academic achievers" loading="lazy" className="gallery-photo-img" width="1280" height="960" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="seminars" style={{display: filter === "all" || filter === "seminars" ? "block" : "none"}} onClick={() => openAt(21)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(21); } }}>
              <img src="/Website/Gallary-Photo/21.jpg" alt="One-on-one audit of notes, test series scorecards, and answer review" loading="lazy" className="gallery-photo-img" width="1152" height="528" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="events" style={{display: filter === "all" || filter === "events" ? "block" : "none"}} onClick={() => openAt(22)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(22); } }}>
              <img src="/assets/img/gallery/11.jpg" alt="Academy group interaction and team activity fostering camaraderie among aspirants" loading="lazy" className="gallery-photo-img" width="600" height="485" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="classroom" style={{display: filter === "all" || filter === "classroom" ? "block" : "none"}} onClick={() => openAt(23)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(23); } }}>
              <img src="/Website/Gallary-Photo/14.jpg" alt="Detailed constitutional articles and legal framework discussion" loading="lazy" className="gallery-photo-img" width="1280" height="960" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="felicitation" style={{display: filter === "all" || filter === "felicitation" ? "block" : "none"}} onClick={() => openAt(24)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(24); } }}>
              <img src="/Website/Gallary-Photo/46.jpeg" alt="Group felicitation of top rank holders and qualifying candidates" loading="lazy" className="gallery-photo-img" width="1280" height="961" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="seminars" style={{display: filter === "all" || filter === "seminars" ? "block" : "none"}} onClick={() => openAt(25)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(25); } }}>
              <img src="/Website/Gallary-Photo/40.jpg" alt="Interactive orientation workshop guiding newcomers on syllabus" loading="lazy" className="gallery-photo-img" width="1280" height="720" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="events" style={{display: filter === "all" || filter === "events" ? "block" : "none"}} onClick={() => openAt(26)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(26); } }}>
              <img src="/assets/img/gallery/13.jpg" alt="Informal student group gathering and collaborative cohort discussion" loading="lazy" className="gallery-photo-img" width="600" height="485" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="classroom" style={{display: filter === "all" || filter === "classroom" ? "block" : "none"}} onClick={() => openAt(27)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(27); } }}>
              <img src="/Website/Gallary-Photo/36.jpg" alt="Deep-dive modules for administrative service aspirants" loading="lazy" className="gallery-photo-img" width="1280" height="720" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="felicitation" style={{display: filter === "all" || filter === "felicitation" ? "block" : "none"}} onClick={() => openAt(28)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(28); } }}>
              <img src="/Website/Gallary-Photo/53.jpeg" alt="Alumni returning to Lakshya Academy as gazetted officers" loading="lazy" className="gallery-photo-img" width="1280" height="960" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="seminars" style={{display: filter === "all" || filter === "seminars" ? "block" : "none"}} onClick={() => openAt(29)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(29); } }}>
              <img src="/Website/Gallary-Photo/49.jpeg" alt="Faculty panel taking live doubts and answering strategy questions" loading="lazy" className="gallery-photo-img" width="1280" height="960" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="events" style={{display: filter === "all" || filter === "events" ? "block" : "none"}} onClick={() => openAt(30)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(30); } }}>
              <img src="/Website/Gallary-Photo/45.jpeg" alt="Cultural assemblies, celebratory gatherings, and institutional milestones" loading="lazy" className="gallery-photo-img" width="1080" height="1020" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="felicitation" style={{display: filter === "all" || filter === "felicitation" ? "block" : "none"}} onClick={() => openAt(31)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(31); } }}>
              <img src="/Website/Gallary-Photo/57.jpeg" alt="Grand stage celebration honoring state rankers and selected aspirants" loading="lazy" className="gallery-photo-img" width="1280" height="960" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="seminars" style={{display: filter === "all" || filter === "seminars" ? "block" : "none"}} onClick={() => openAt(32)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(32); } }}>
              <img src="/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.25 PM.jpeg" alt="Director Atul Nikumbh speaking from podium delivering career guidance lecture" loading="lazy" className="gallery-photo-img" width="960" height="1280" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="felicitation" style={{display: filter === "all" || filter === "felicitation" ? "block" : "none"}} onClick={() => openAt(33)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(33); } }}>
              <img src="/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.19 PM (1).jpeg" alt="Lakshya Academy mentor being formally felicitated on stage by dignitaries" loading="lazy" className="gallery-photo-img" width="600" height="485" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="seminars" style={{display: filter === "all" || filter === "seminars" ? "block" : "none"}} onClick={() => openAt(34)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(34); } }}>
              <img src="/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.26 PM (2).jpeg" alt="College authority presenting honorary sapling to Mr. Atul Nikumbh on seminar stage" loading="lazy" className="gallery-photo-img" width="960" height="1280" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="felicitation" style={{display: filter === "all" || filter === "felicitation" ? "block" : "none"}} onClick={() => openAt(35)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(35); } }}>
              <img src="/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.19 PM.jpeg" alt="Row of golden star trophies and achievement awards presented by Lakshya Career Academy" loading="lazy" className="gallery-photo-img" width="600" height="485" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="seminars" style={{display: filter === "all" || filter === "seminars" ? "block" : "none"}} onClick={() => openAt(36)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(36); } }}>
              <img src="/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.26 PM.jpeg" alt="Formal group photo with college principals, professors, and mentors" loading="lazy" className="gallery-photo-img" width="1280" height="960" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="felicitation" style={{display: filter === "all" || filter === "felicitation" ? "block" : "none"}} onClick={() => openAt(37)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(37); } }}>
              <img src="/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.22 PM.jpeg" alt="Mentor presenting merit trophy and congratulating an achiever in the classroom" loading="lazy" className="gallery-photo-img" width="1280" height="961" decoding="async" />
            </div>
            <div className="gallery-photo-item" data-category="seminars" style={{display: filter === "all" || filter === "seminars" ? "block" : "none"}} onClick={() => openAt(38)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAt(38); } }}>
              <img src="/assets/img/newly provided/WhatsApp Image 2026-10-21 at 1.13.27 PM.jpeg" alt="Event collage showing traditional lamp lighting, podium address, and student audience" loading="lazy" className="gallery-photo-img" width="1440" height="1440" decoding="async" />
            </div>
          </div>
        </div>
      </section>

      <CourseConsultationSection
        heading="Schedule a Campus Visit"
        description="Experience a live lecture session and meet founder directors in Pandit Colony, Nashik."
        submitLabel="Request Campus Visit 📞"
      />

      <FinalCtaBanner />

      <LightboxModal
        isOpen={lightboxPos !== null}
        imageSrc={activeItem ? activeItem.src : ''}
        caption={activeItem ? t(activeItem.title) : ''}
        counterText={counterText}
        onClose={() => setLightboxPos(null)}
        onPrev={() => setLightboxPos((p) => (p - 1 + visibleItems.length) % visibleItems.length)}
        onNext={() => setLightboxPos((p) => (p + 1) % visibleItems.length)}
      />
    </MainLayout>
  );
}
