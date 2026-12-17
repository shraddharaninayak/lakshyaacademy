import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/class-material.css';
import MainLayout from '../layouts/MainLayout';
import { MaterialOrderSection } from '../components/sections/CourseConsultationSection';

export default function ClassMaterial() {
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
              <span data-fit-txt="">CLASS MATERIAL</span>
            </h1>
          </div>
          <div className="flagship-banner__txt">
            <p className="flagship-banner__txt-col">
Subjectwise Master Notes
              <br />
Descriptive & Objective Formats 
            </p>
            <p className="flagship-banner__txt-col">
Monthly Current Affairs Magazines
              <br />
Weekly Diagnostic Test Series 
            </p>
          </div>
        </div>
      </section>

      <section className="section-pillars pv-large bg-colorway-dark-beige">
        <div className="section section--large">
          <div className="section-header" style={{"textAlign": "center", "marginBottom": "3rem"}}>
            <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Classroom Archives</span>
            <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem"}}>Class Material & Resources Portal</h2>
            <p className="lead" style={{"maxWidth": "760px", "margin": "0.75rem auto 0", "fontSize": "1.05rem", "color": "var(--color-text-muted)"}}>Access specialized classroom learning modules, monthly current affairs publications, and rigorous diagnostic mock test papers designed for MPSC, UPSC & Maharashtra Competitive Exams. </p>
          </div>
          <div className="grid grid-3" style={{"gap": "2rem"}}>
            <article className="card-bespoke" style={{"borderRadius": "16px", "overflow": "hidden", "display": "flex", "flexDirection": "column", "background": "#FFFDF9", "border": "1px solid rgba(139, 30, 30, 0.12)", "boxShadow": "0 10px 30px rgba(15, 30, 54, 0.05)", "transition": "transform 0.3s ease, box-shadow 0.3s ease"}}>
              <div className="card-bespoke__visual" style={{"height": "220px", "position": "relative", "overflow": "hidden", "background": "#0F1E36"}}>
                <img src="/assets/img/gallery/updated/15.JPG" alt="MPSC Classroom Lecture and Class Notes Study at Lakshya Career Academy Nashik" style={{"width": "100%", "height": "100%", "objectFit": "cover"}} width="853" height="1280" decoding="async" loading="lazy" />
                <span className="card-bespoke__badge card-bespoke__badge--burgundy" style={{"position": "absolute", "top": "1rem", "left": "1rem", "zIndex": "2"}}>Subjectwise Modules </span>
              </div>
              <div className="card-bespoke__body" style={{"padding": "1.75rem", "display": "flex", "flexDirection": "column", "flexGrow": "1"}}>
                <h3 className="card-bespoke__title" style={{"fontSize": "1.45rem", "fontWeight": "800", "color": "#0F1E36", "marginBottom": "0.5rem"}}>Class Notes</h3>
                <p className="card-bespoke__desc" style={{"fontSize": "0.92rem", "color": "#4B5563", "lineHeight": "1.55", "marginBottom": "1.25rem"}}>Faculty-prepared master notes covering Core GS, Polity, History, Science, CSAT and language subjects in both Marathi and English mediums. </p>
                <div className="card-bespoke__specs" style={{"marginBottom": "1.75rem", "borderTop": "1px solid rgba(15, 30, 54, 0.08)", "paddingTop": "1rem"}}>
                  <div className="card-bespoke__spec-row" style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem", "fontSize": "0.85rem"}}>
                    <span className="card-bespoke__spec-label" style={{"fontWeight": "700", "color": "#0F1E36"}}>Subjects:</span>
                    <span className="card-bespoke__spec-val" style={{"color": "#64748B"}}>Polity, Hist, Geo, Sci & CSAT</span>
                  </div>
                  <div className="card-bespoke__spec-row" style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem", "fontSize": "0.85rem"}}>
                    <span className="card-bespoke__spec-label" style={{"fontWeight": "700", "color": "#0F1E36"}}>Format:</span>
                    <span className="card-bespoke__spec-val" style={{"color": "#64748B"}}>Standardized High-Yield PDFs</span>
                  </div>
                  <div className="card-bespoke__spec-row" style={{"display": "flex", "justifyContent": "space-between", "fontSize": "0.85rem"}}>
                    <span className="card-bespoke__spec-label" style={{"fontWeight": "700", "color": "#0F1E36"}}>Medium:</span>
                    <span className="card-bespoke__spec-val" style={{"color": "#8B1E1E", "fontWeight": "700"}}>Marathi & English Editions</span>
                  </div>
                </div>
                <div className="card-bespoke__actions" style={{"marginTop": "auto"}}>
                  <Link to="/class-notes" className="btn btn--burgundy" style={{"width": "100%", "textAlign": "center", "justifyContent": "center", "borderRadius": "9999px"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Browse Class Notes">Browse Class Notes</span>
                    </span>
                  </Link>
                </div>
              </div>
            </article>
            <article className="card-bespoke" style={{"borderRadius": "16px", "overflow": "hidden", "display": "flex", "flexDirection": "column", "background": "#FFFDF9", "border": "1px solid rgba(139, 30, 30, 0.12)", "boxShadow": "0 10px 30px rgba(15, 30, 54, 0.05)", "transition": "transform 0.3s ease, box-shadow 0.3s ease"}}>
              <div className="card-bespoke__visual" style={{"height": "220px", "position": "relative", "overflow": "hidden", "background": "#0F1E36"}}>
                <img src="/assets/magazine/magazine-cover-oct-2026-mr.jpg" alt="Lakshya Career Academy Monthly Current Affairs Magazine Cover" style={{"width": "100%", "height": "100%", "objectFit": "cover", "objectPosition": "center top"}} width="667" height="1000" decoding="async" loading="lazy" />
                <span className="card-bespoke__badge card-bespoke__badge--gold" style={{"position": "absolute", "top": "1rem", "left": "1rem", "zIndex": "2"}}>Monthly Publications </span>
              </div>
              <div className="card-bespoke__body" style={{"padding": "1.75rem", "display": "flex", "flexDirection": "column", "flexGrow": "1"}}>
                <h3 className="card-bespoke__title" style={{"fontSize": "1.45rem", "fontWeight": "800", "color": "#0F1E36", "marginBottom": "0.5rem"}}>Class Magazine</h3>
                <p className="card-bespoke__desc" style={{"fontSize": "0.92rem", "color": "#4B5563", "lineHeight": "1.55", "marginBottom": "1.25rem"}}>Monthly academy current affairs digests featuring in-depth analysis of state, national and international events for MPSC & UPSC aspirants. </p>
                <div className="card-bespoke__specs" style={{"marginBottom": "1.75rem", "borderTop": "1px solid rgba(15, 30, 54, 0.08)", "paddingTop": "1rem"}}>
                  <div className="card-bespoke__spec-row" style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem", "fontSize": "0.85rem"}}>
                    <span className="card-bespoke__spec-label" style={{"fontWeight": "700", "color": "#0F1E36"}}>Frequency:</span>
                    <span className="card-bespoke__spec-val" style={{"color": "#64748B"}}>Monthly Edition Digests</span>
                  </div>
                  <div className="card-bespoke__spec-row" style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem", "fontSize": "0.85rem"}}>
                    <span className="card-bespoke__spec-label" style={{"fontWeight": "700", "color": "#0F1E36"}}>Coverage:</span>
                    <span className="card-bespoke__spec-val" style={{"color": "#64748B"}}>MPSC, UPSC & Combined Exams</span>
                  </div>
                  <div className="card-bespoke__spec-row" style={{"display": "flex", "justifyContent": "space-between", "fontSize": "0.85rem"}}>
                    <span className="card-bespoke__spec-label" style={{"fontWeight": "700", "color": "#0F1E36"}}>Medium:</span>
                    <span className="card-bespoke__spec-val" style={{"color": "#8B1E1E", "fontWeight": "700"}}>English & Marathi Publications</span>
                  </div>
                </div>
                <div className="card-bespoke__actions" style={{"marginTop": "auto"}}>
                  <Link to="/class-magazine" className="btn btn--burgundy" style={{"width": "100%", "textAlign": "center", "justifyContent": "center", "borderRadius": "9999px"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Explore Class Magazine">Explore Class Magazine</span>
                    </span>
                  </Link>
                </div>
              </div>
            </article>
            <article className="card-bespoke" style={{"borderRadius": "16px", "overflow": "hidden", "display": "flex", "flexDirection": "column", "background": "#FFFDF9", "border": "1px solid rgba(139, 30, 30, 0.12)", "boxShadow": "0 10px 30px rgba(15, 30, 54, 0.05)", "transition": "transform 0.3s ease, box-shadow 0.3s ease"}}>
              <div className="card-bespoke__visual" style={{"height": "220px", "position": "relative", "overflow": "hidden", "background": "#0F1E36"}}>
                <img src="/assets/img/courses/combine-group-b-hero.jpg" alt="MPSC Combine Group B and C Test Series and Preparation at Lakshya Academy Nashik" style={{"width": "100%", "height": "100%", "objectFit": "cover"}} width="1024" height="576" decoding="async" loading="lazy" />
                <span className="card-bespoke__badge card-bespoke__badge--burgundy" style={{"position": "absolute", "top": "1rem", "left": "1rem", "zIndex": "2"}}>Diagnostic Mock Exams </span>
              </div>
              <div className="card-bespoke__body" style={{"padding": "1.75rem", "display": "flex", "flexDirection": "column", "flexGrow": "1"}}>
                <h3 className="card-bespoke__title" style={{"fontSize": "1.45rem", "fontWeight": "800", "color": "#0F1E36", "marginBottom": "0.5rem"}}>Test Series</h3>
                <p className="card-bespoke__desc" style={{"fontSize": "0.92rem", "color": "#4B5563", "lineHeight": "1.55", "marginBottom": "1.25rem"}}>Topic-wise and comprehensive simulated test papers aligned with latest exam patterns, accompanied by complete answer keys and solutions. </p>
                <div className="card-bespoke__specs" style={{"marginBottom": "1.75rem", "borderTop": "1px solid rgba(15, 30, 54, 0.08)", "paddingTop": "1rem"}}>
                  <div className="card-bespoke__spec-row" style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem", "fontSize": "0.85rem"}}>
                    <span className="card-bespoke__spec-label" style={{"fontWeight": "700", "color": "#0F1E36"}}>Target:</span>
                    <span className="card-bespoke__spec-val" style={{"color": "#64748B"}}>Rajyaseva & Combine Gr. B/C</span>
                  </div>
                  <div className="card-bespoke__spec-row" style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem", "fontSize": "0.85rem"}}>
                    <span className="card-bespoke__spec-label" style={{"fontWeight": "700", "color": "#0F1E36"}}>Papers:</span>
                    <span className="card-bespoke__spec-val" style={{"color": "#64748B"}}>Serial Tests 1 through 18</span>
                  </div>
                  <div className="card-bespoke__spec-row" style={{"display": "flex", "justifyContent": "space-between", "fontSize": "0.85rem"}}>
                    <span className="card-bespoke__spec-label" style={{"fontWeight": "700", "color": "#0F1E36"}}>Solutions:</span>
                    <span className="card-bespoke__spec-val" style={{"color": "#8B1E1E", "fontWeight": "700"}}>Detailed Answer Keys Included</span>
                  </div>
                </div>
                <div className="card-bespoke__actions" style={{"marginTop": "auto"}}>
                  <Link to="/test-series" className="btn btn--burgundy" style={{"width": "100%", "textAlign": "center", "justifyContent": "center", "borderRadius": "9999px"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Access Test Series">Access Test Series</span>
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <MaterialOrderSection
        title="Order Class Material & Test Series"
        description="Connect with our academic library desk to receive study material booklets and diagnostic test papers."
        defaultMaterial="Class Notes (Subjectwise Summaries)"
      />
    </MainLayout>
  );
}
