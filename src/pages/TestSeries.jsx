import React from 'react';
import '../styles/class-material.css';
import MainLayout from '../layouts/MainLayout';
import { MaterialOrderSection } from '../components/sections/CourseConsultationSection';
import AppPromoBanner from '../components/common/AppPromoBanner';

export default function TestSeries() {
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
              <span data-fit-txt="">TEST SERIES</span>
            </h1>
          </div>
          <div className="flagship-banner__txt">
            <p className="flagship-banner__txt-col">
Comprehensive Mock Tests
              <br />
Pattern-Aligned Question Papers 
            </p>
            <p className="flagship-banner__txt-col">
Complete Solutions & Answer Keys
              <br />
Diagnostic Performance Evaluation 
            </p>
          </div>
        </div>
      </section>

      <section className="section-pillars pv-large bg-colorway-dark-beige">
        <div className="section section--large">
          <div className="section-header" style={{"textAlign": "center", "marginBottom": "2.5rem"}}>
            <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Assessment & Mock Exams</span>
            <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem"}}>Lakshya Academy Test Series</h2>
            <p className="lead" style={{"maxWidth": "720px", "margin": "0.75rem auto 0", "fontSize": "1rem", "color": "var(--color-text-muted)"}}>Solve topic-wise and full-length test series papers with detailed answer keys, model answers, and explanations. </p>
          </div>
          <div className="material-section-block" id="test-series" style={{"scrollMarginTop": "110px"}}>
            <div style={{"borderLeft": "4px solid var(--color-slate)", "paddingLeft": "1.25rem", "marginBottom": "1.75rem"}}>
              <span className="txt-uppercase-cap" style={{"color": "var(--color-slate)"}}>Section 03</span>
              <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.25rem"}}>Test Series</h2>
              <p style={{"color": "var(--color-text-secondary)", "fontSize": "1rem", "marginTop": "0.5rem", "maxWidth": "800px", "lineHeight": "1.6"}}>Rigorous weekly diagnostic test series, OMR preliminary practice papers, and descriptive answer-writing mock tests evaluated with 1-on-1 mentorship feedback. </p>
            </div>
            <div className="grid grid-3" style={{"gap": "2rem"}}>
              <article className="card-bespoke" style={{"padding": "1.75rem", "background": "#FFFFFF", "display": "flex", "flexDirection": "column", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 4px 16px rgba(0, 0, 0, 0.03)"}}>
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "marginBottom": "1rem", "flexWrap": "wrap"}}>
                  <span style={{"background": "#0F1E36", "color": "#FFFFFF", "fontSize": "0.72rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "letterSpacing": "0.03em"}}>Foundation Test </span>
                  <span style={{"fontSize": "0.72rem", "fontWeight": "700", "color": "#8C6B2D", "background": "#FBF6EC", "border": "1px solid rgba(179, 142, 70, 0.3)", "padding": "0.18rem 0.55rem", "borderRadius": "9999px", "letterSpacing": "0.02em"}}>TEST 01 </span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.6rem", "fontSize": "1.12rem", "lineHeight": "1.35"}}>Test 01: School Books 1 (New Batch 2024–2025) </h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem", "flexGrow": "1"}}>State board textbook foundation evaluation and merit score sheet for new batch preparation. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "flexWrap": "wrap"}}>
                  <span style={{"fontSize": "0.78rem", "color": "var(--color-text-secondary)", "fontWeight": "600"}}>Merit Sheet • PDF</span>
                  <a href="/assets/Test%20Series/TEST%201%20School%20books%201%20New%20batch%202024-2025.pdf" target="_blank" rel="noopener noreferrer" className="btn btn--small btn--burgundy" style={{"display": "inline-flex", "alignItems": "center", "gap": "0.35rem", "whiteSpace": "nowrap"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="View Test Paper (PDF)">View Test Paper (PDF)</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "1.75rem", "background": "#FFFFFF", "display": "flex", "flexDirection": "column", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 4px 16px rgba(0, 0, 0, 0.03)"}}>
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "marginBottom": "1rem", "flexWrap": "wrap"}}>
                  <span style={{"background": "#8B1E1E", "color": "#FFFFFF", "fontSize": "0.72rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "letterSpacing": "0.03em"}}>Subjective Test </span>
                  <span style={{"fontSize": "0.72rem", "fontWeight": "700", "color": "#8C6B2D", "background": "#FBF6EC", "border": "1px solid rgba(179, 142, 70, 0.3)", "padding": "0.18rem 0.55rem", "borderRadius": "9999px", "letterSpacing": "0.02em"}}>TEST 14 </span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.6rem", "fontSize": "1.12rem", "lineHeight": "1.35"}}>Test 14: Polity & History Subjective 1 </h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem", "flexGrow": "1"}}>Mains descriptive subjective paper covering Indian Polity, Constitution and History (250 Marks). </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "flexWrap": "wrap"}}>
                  <span style={{"fontSize": "0.78rem", "color": "var(--color-text-secondary)", "fontWeight": "600"}}>Mains Subjective • PDF</span>
                  <a href="/assets/Test%20Series/Test%20No%2014%20Polity-hist%20subj%201.pdf" target="_blank" rel="noopener noreferrer" className="btn btn--small btn--burgundy" style={{"display": "inline-flex", "alignItems": "center", "gap": "0.35rem", "whiteSpace": "nowrap"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="View Test Paper (PDF)">View Test Paper (PDF)</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "1.75rem", "background": "#FFFFFF", "display": "flex", "flexDirection": "column", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 4px 16px rgba(0, 0, 0, 0.03)"}}>
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "marginBottom": "1rem", "flexWrap": "wrap"}}>
                  <span style={{"background": "#8B1E1E", "color": "#FFFFFF", "fontSize": "0.72rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "letterSpacing": "0.03em"}}>Descriptive Test </span>
                  <span style={{"fontSize": "0.72rem", "fontWeight": "700", "color": "#8C6B2D", "background": "#FBF6EC", "border": "1px solid rgba(179, 142, 70, 0.3)", "padding": "0.18rem 0.55rem", "borderRadius": "9999px", "letterSpacing": "0.02em"}}>TEST 17 </span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.6rem", "fontSize": "1.12rem", "lineHeight": "1.35"}}>Test 17: Descriptive International Relations </h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem", "flexGrow": "1"}}>Mains descriptive examination paper focusing on International Relations and foreign policy (250 Marks). </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "flexWrap": "wrap"}}>
                  <span style={{"fontSize": "0.78rem", "color": "var(--color-text-secondary)", "fontWeight": "600"}}>Mains Descriptive • PDF</span>
                  <a href="/assets/Test%20Series/TEST%20No%2017%20Descriptive%20IR.pdf" target="_blank" rel="noopener noreferrer" className="btn btn--small btn--burgundy" style={{"display": "inline-flex", "alignItems": "center", "gap": "0.35rem", "whiteSpace": "nowrap"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="View Test Paper (PDF)">View Test Paper (PDF)</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "1.75rem", "background": "#FFFFFF", "display": "flex", "flexDirection": "column", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 4px 16px rgba(0, 0, 0, 0.03)"}}>
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "marginBottom": "1rem", "flexWrap": "wrap"}}>
                  <span style={{"background": "#8B1E1E", "color": "#FFFFFF", "fontSize": "0.72rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "letterSpacing": "0.03em"}}>Descriptive Test </span>
                  <span style={{"fontSize": "0.72rem", "fontWeight": "700", "color": "#8C6B2D", "background": "#FBF6EC", "border": "1px solid rgba(179, 142, 70, 0.3)", "padding": "0.18rem 0.55rem", "borderRadius": "9999px", "letterSpacing": "0.02em"}}>TEST 18 </span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.6rem", "fontSize": "1.12rem", "lineHeight": "1.35"}}>Test 18: Descriptive Examination Test </h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem", "flexGrow": "1"}}>Full descriptive mock test paper designed for analytical answer writing practice (250 Marks). </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "flexWrap": "wrap"}}>
                  <span style={{"fontSize": "0.78rem", "color": "var(--color-text-secondary)", "fontWeight": "600"}}>Mains Descriptive • PDF</span>
                  <a href="/assets/Test%20Series/TEST%20No%2018%20Descriptive.pdf" target="_blank" rel="noopener noreferrer" className="btn btn--small btn--burgundy" style={{"display": "inline-flex", "alignItems": "center", "gap": "0.35rem", "whiteSpace": "nowrap"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="View Test Paper (PDF)">View Test Paper (PDF)</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "1.75rem", "background": "#FFFFFF", "display": "flex", "flexDirection": "column", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 4px 16px rgba(0, 0, 0, 0.03)"}}>
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "marginBottom": "1rem", "flexWrap": "wrap"}}>
                  <span style={{"background": "#0F1E36", "color": "#FFFFFF", "fontSize": "0.72rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "letterSpacing": "0.03em"}}>Full Length Test </span>
                  <span style={{"fontSize": "0.72rem", "fontWeight": "700", "color": "#8C6B2D", "background": "#FBF6EC", "border": "1px solid rgba(179, 142, 70, 0.3)", "padding": "0.18rem 0.55rem", "borderRadius": "9999px", "letterSpacing": "0.02em"}}>TEST 24 </span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.6rem", "fontSize": "1.12rem", "lineHeight": "1.35"}}>Test 24: Indian Polity Full Length </h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem", "flexGrow": "1"}}>Complete 44-page full-length question paper on Indian Constitution, governance structures and rights. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "flexWrap": "wrap"}}>
                  <span style={{"fontSize": "0.78rem", "color": "var(--color-text-secondary)", "fontWeight": "600"}}>44-Page Paper • PDF</span>
                  <a href="/assets/Test%20Series/Test%2024%20Indian%20Polity%20Full%20length.pdf" target="_blank" rel="noopener noreferrer" className="btn btn--small btn--burgundy" style={{"display": "inline-flex", "alignItems": "center", "gap": "0.35rem", "whiteSpace": "nowrap"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="View Test Paper (PDF)">View Test Paper (PDF)</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "1.75rem", "background": "#FFFFFF", "display": "flex", "flexDirection": "column", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 4px 16px rgba(0, 0, 0, 0.03)"}}>
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "marginBottom": "1rem", "flexWrap": "wrap"}}>
                  <span style={{"background": "#0F1E36", "color": "#FFFFFF", "fontSize": "0.72rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "letterSpacing": "0.03em"}}>Full Length Test </span>
                  <span style={{"fontSize": "0.72rem", "fontWeight": "700", "color": "#8C6B2D", "background": "#FBF6EC", "border": "1px solid rgba(179, 142, 70, 0.3)", "padding": "0.18rem 0.55rem", "borderRadius": "9999px", "letterSpacing": "0.02em"}}>TEST 25 </span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.6rem", "fontSize": "1.12rem", "lineHeight": "1.35"}}>Test 25: General Science Full Length </h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem", "flexGrow": "1"}}>Complete 40-page preliminary examination paper covering Physics, Chemistry, Biology and Technology. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "flexWrap": "wrap"}}>
                  <span style={{"fontSize": "0.78rem", "color": "var(--color-text-secondary)", "fontWeight": "600"}}>40-Page Paper • PDF</span>
                  <a href="/assets/Test%20Series/Test%20No%2025%20General%20Science%20Full%20length.pdf" target="_blank" rel="noopener noreferrer" className="btn btn--small btn--burgundy" style={{"display": "inline-flex", "alignItems": "center", "gap": "0.35rem", "whiteSpace": "nowrap"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="View Test Paper (PDF)">View Test Paper (PDF)</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "1.75rem", "background": "#FFFFFF", "display": "flex", "flexDirection": "column", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 4px 16px rgba(0, 0, 0, 0.03)"}}>
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "marginBottom": "1rem", "flexWrap": "wrap"}}>
                  <span style={{"background": "#B38E46", "color": "#FFFFFF", "fontSize": "0.72rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "letterSpacing": "0.03em"}}>Half Length Test </span>
                  <span style={{"fontSize": "0.72rem", "fontWeight": "700", "color": "#8C6B2D", "background": "#FBF6EC", "border": "1px solid rgba(179, 142, 70, 0.3)", "padding": "0.18rem 0.55rem", "borderRadius": "9999px", "letterSpacing": "0.02em"}}>TEST 26 </span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.6rem", "fontSize": "1.12rem", "lineHeight": "1.35"}}>Test 26: Reasoning Half Length </h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem", "flexGrow": "1"}}>Diagnostic CSAT reasoning evaluation paper and score analysis sheet assessing logical deduction. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "flexWrap": "wrap"}}>
                  <span style={{"fontSize": "0.78rem", "color": "var(--color-text-secondary)", "fontWeight": "600"}}>Score Roster • PDF</span>
                  <a href="/assets/Test%20Series/TEST%2026%20REASONING%20HALF%20LENGTH.pdf" target="_blank" rel="noopener noreferrer" className="btn btn--small btn--burgundy" style={{"display": "inline-flex", "alignItems": "center", "gap": "0.35rem", "whiteSpace": "nowrap"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="View Test Paper (PDF)">View Test Paper (PDF)</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "1.75rem", "background": "#FFFFFF", "display": "flex", "flexDirection": "column", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 4px 16px rgba(0, 0, 0, 0.03)"}}>
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "marginBottom": "1rem", "flexWrap": "wrap"}}>
                  <span style={{"background": "#0F1E36", "color": "#FFFFFF", "fontSize": "0.72rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "letterSpacing": "0.03em"}}>Full Length Test </span>
                  <span style={{"fontSize": "0.72rem", "fontWeight": "700", "color": "#8C6B2D", "background": "#FBF6EC", "border": "1px solid rgba(179, 142, 70, 0.3)", "padding": "0.18rem 0.55rem", "borderRadius": "9999px", "letterSpacing": "0.02em"}}>TEST 26 </span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.6rem", "fontSize": "1.12rem", "lineHeight": "1.35"}}>Test 26: Modern India Full Length </h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem", "flexGrow": "1"}}>Extensive 46-page full-length mock paper covering Modern Indian History and National Movement. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "flexWrap": "wrap"}}>
                  <span style={{"fontSize": "0.78rem", "color": "var(--color-text-secondary)", "fontWeight": "600"}}>46-Page Paper • PDF</span>
                  <a href="/assets/Test%20Series/Test%20No%2026%20%20Modern%20India%20Full%20length.pdf" target="_blank" rel="noopener noreferrer" className="btn btn--small btn--burgundy" style={{"display": "inline-flex", "alignItems": "center", "gap": "0.35rem", "whiteSpace": "nowrap"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="View Test Paper (PDF)">View Test Paper (PDF)</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "1.75rem", "background": "#FFFFFF", "display": "flex", "flexDirection": "column", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 4px 16px rgba(0, 0, 0, 0.03)"}}>
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "marginBottom": "1rem", "flexWrap": "wrap"}}>
                  <span style={{"background": "#0F1E36", "color": "#FFFFFF", "fontSize": "0.72rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "letterSpacing": "0.03em"}}>Full Length Test </span>
                  <span style={{"fontSize": "0.72rem", "fontWeight": "700", "color": "#8C6B2D", "background": "#FBF6EC", "border": "1px solid rgba(179, 142, 70, 0.3)", "padding": "0.18rem 0.55rem", "borderRadius": "9999px", "letterSpacing": "0.02em"}}>TEST 27 </span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.6rem", "fontSize": "1.12rem", "lineHeight": "1.35"}}>Test 27: Modern India Full Length </h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem", "flexGrow": "1"}}>Full-length Modern Indian History evaluation sheet with performance rankings and marks breakdown. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "flexWrap": "wrap"}}>
                  <span style={{"fontSize": "0.78rem", "color": "var(--color-text-secondary)", "fontWeight": "600"}}>Score Roster • PDF</span>
                  <a href="/assets/Test%20Series/TEST%2027%20Modern%20India%20Full%20Length.pdf" target="_blank" rel="noopener noreferrer" className="btn btn--small btn--burgundy" style={{"display": "inline-flex", "alignItems": "center", "gap": "0.35rem", "whiteSpace": "nowrap"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="View Test Paper (PDF)">View Test Paper (PDF)</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "1.75rem", "background": "#FFFFFF", "display": "flex", "flexDirection": "column", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 4px 16px rgba(0, 0, 0, 0.03)"}}>
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "marginBottom": "1rem", "flexWrap": "wrap"}}>
                  <span style={{"background": "#B38E46", "color": "#FFFFFF", "fontSize": "0.72rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "letterSpacing": "0.03em"}}>Half Length Test </span>
                  <span style={{"fontSize": "0.72rem", "fontWeight": "700", "color": "#8C6B2D", "background": "#FBF6EC", "border": "1px solid rgba(179, 142, 70, 0.3)", "padding": "0.18rem 0.55rem", "borderRadius": "9999px", "letterSpacing": "0.02em"}}>TEST 27 </span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.6rem", "fontSize": "1.12rem", "lineHeight": "1.35"}}>Test 27: Reasoning Half Length </h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem", "flexGrow": "1"}}>24-page CSAT mental ability and analytical reasoning practice test paper with detailed solutions. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "flexWrap": "wrap"}}>
                  <span style={{"fontSize": "0.78rem", "color": "var(--color-text-secondary)", "fontWeight": "600"}}>24-Page Paper • PDF</span>
                  <a href="/assets/Test%20Series/Test%2027%20Reasoning%20Half%20length.pdf" target="_blank" rel="noopener noreferrer" className="btn btn--small btn--burgundy" style={{"display": "inline-flex", "alignItems": "center", "gap": "0.35rem", "whiteSpace": "nowrap"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="View Test Paper (PDF)">View Test Paper (PDF)</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "1.75rem", "background": "#FFFFFF", "display": "flex", "flexDirection": "column", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 4px 16px rgba(0, 0, 0, 0.03)"}}>
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "marginBottom": "1rem", "flexWrap": "wrap"}}>
                  <span style={{"background": "#0F1E36", "color": "#FFFFFF", "fontSize": "0.72rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "letterSpacing": "0.03em"}}>Full Length Test </span>
                  <span style={{"fontSize": "0.72rem", "fontWeight": "700", "color": "#8C6B2D", "background": "#FBF6EC", "border": "1px solid rgba(179, 142, 70, 0.3)", "padding": "0.18rem 0.55rem", "borderRadius": "9999px", "letterSpacing": "0.02em"}}>TEST 28 </span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.6rem", "fontSize": "1.12rem", "lineHeight": "1.35"}}>Test 28: Indian Economy Full Length </h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem", "flexGrow": "1"}}>Official answer key and question solutions sheet for the full-length Indian Economy test series. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "flexWrap": "wrap"}}>
                  <span style={{"fontSize": "0.78rem", "color": "var(--color-text-secondary)", "fontWeight": "600"}}>Answer Key • PDF</span>
                  <a href="/assets/Test%20Series/Test%2028%20Indian%20Economy%20Full%20length.pdf" target="_blank" rel="noopener noreferrer" className="btn btn--small btn--burgundy" style={{"display": "inline-flex", "alignItems": "center", "gap": "0.35rem", "whiteSpace": "nowrap"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="View Test Paper (PDF)">View Test Paper (PDF)</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "1.75rem", "background": "#FFFFFF", "display": "flex", "flexDirection": "column", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 4px 16px rgba(0, 0, 0, 0.03)"}}>
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "marginBottom": "1rem", "flexWrap": "wrap"}}>
                  <span style={{"background": "#0F1E36", "color": "#FFFFFF", "fontSize": "0.72rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "letterSpacing": "0.03em"}}>Full Length Test </span>
                  <span style={{"fontSize": "0.72rem", "fontWeight": "700", "color": "#8C6B2D", "background": "#FBF6EC", "border": "1px solid rgba(179, 142, 70, 0.3)", "padding": "0.18rem 0.55rem", "borderRadius": "9999px", "letterSpacing": "0.02em"}}>TEST 29 </span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.6rem", "fontSize": "1.12rem", "lineHeight": "1.35"}}>Test 29: Geography Full Length </h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem", "flexGrow": "1"}}>Full-length Physical, Indian and Maharashtra Geography diagnostic evaluation report with scores. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "flexWrap": "wrap"}}>
                  <span style={{"fontSize": "0.78rem", "color": "var(--color-text-secondary)", "fontWeight": "600"}}>Evaluation Report • PDF</span>
                  <a href="/assets/Test%20Series/TEST%2029%20GEOGRAPHY%20FULL%20LENGTH.pdf" target="_blank" rel="noopener noreferrer" className="btn btn--small btn--burgundy" style={{"display": "inline-flex", "alignItems": "center", "gap": "0.35rem", "whiteSpace": "nowrap"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="View Test Paper (PDF)">View Test Paper (PDF)</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "1.75rem", "background": "#FFFFFF", "display": "flex", "flexDirection": "column", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 4px 16px rgba(0, 0, 0, 0.03)"}}>
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "marginBottom": "1rem", "flexWrap": "wrap"}}>
                  <span style={{"background": "#0F1E36", "color": "#FFFFFF", "fontSize": "0.72rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "letterSpacing": "0.03em"}}>Full Length Test </span>
                  <span style={{"fontSize": "0.72rem", "fontWeight": "700", "color": "#8C6B2D", "background": "#FBF6EC", "border": "1px solid rgba(179, 142, 70, 0.3)", "padding": "0.18rem 0.55rem", "borderRadius": "9999px", "letterSpacing": "0.02em"}}>TEST 30 </span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.6rem", "fontSize": "1.12rem", "lineHeight": "1.35"}}>Test 30: Indian Economy Full Length </h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem", "flexGrow": "1"}}>Full-length Indian Economy assessment answer key covering macroeconomics and fiscal policy. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "flexWrap": "wrap"}}>
                  <span style={{"fontSize": "0.78rem", "color": "var(--color-text-secondary)", "fontWeight": "600"}}>Answer Key • PDF</span>
                  <a href="/assets/Test%20Series/Test%2030%20Indian%20Economy%20Full%20length.pdf" target="_blank" rel="noopener noreferrer" className="btn btn--small btn--burgundy" style={{"display": "inline-flex", "alignItems": "center", "gap": "0.35rem", "whiteSpace": "nowrap"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="View Test Paper (PDF)">View Test Paper (PDF)</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "1.75rem", "background": "#FFFFFF", "display": "flex", "flexDirection": "column", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 4px 16px rgba(0, 0, 0, 0.03)"}}>
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "marginBottom": "1rem", "flexWrap": "wrap"}}>
                  <span style={{"background": "#0F1E36", "color": "#FFFFFF", "fontSize": "0.72rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "letterSpacing": "0.03em"}}>Full Length Test </span>
                  <span style={{"fontSize": "0.72rem", "fontWeight": "700", "color": "#8C6B2D", "background": "#FBF6EC", "border": "1px solid rgba(179, 142, 70, 0.3)", "padding": "0.18rem 0.55rem", "borderRadius": "9999px", "letterSpacing": "0.02em"}}>TEST 30 </span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.6rem", "fontSize": "1.12rem", "lineHeight": "1.35"}}>Test 30: Reasoning Full Length </h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem", "flexGrow": "1"}}>Exhaustive 30-page CSAT full-length reasoning and quantitative aptitude question paper with keys. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "flexWrap": "wrap"}}>
                  <span style={{"fontSize": "0.78rem", "color": "var(--color-text-secondary)", "fontWeight": "600"}}>30-Page Paper • PDF</span>
                  <a href="/assets/Test%20Series/Test%2030%20Reasoining%20full%20length.pdf" target="_blank" rel="noopener noreferrer" className="btn btn--small btn--burgundy" style={{"display": "inline-flex", "alignItems": "center", "gap": "0.35rem", "whiteSpace": "nowrap"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="View Test Paper (PDF)">View Test Paper (PDF)</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "1.75rem", "background": "#FFFFFF", "display": "flex", "flexDirection": "column", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 4px 16px rgba(0, 0, 0, 0.03)"}}>
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "marginBottom": "1rem", "flexWrap": "wrap"}}>
                  <span style={{"background": "#0F1E36", "color": "#FFFFFF", "fontSize": "0.72rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "letterSpacing": "0.03em"}}>Full Length Test </span>
                  <span style={{"fontSize": "0.72rem", "fontWeight": "700", "color": "#8C6B2D", "background": "#FBF6EC", "border": "1px solid rgba(179, 142, 70, 0.3)", "padding": "0.18rem 0.55rem", "borderRadius": "9999px", "letterSpacing": "0.02em"}}>TEST 31 </span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.6rem", "fontSize": "1.12rem", "lineHeight": "1.35"}}>Test 31: Ancient & Medieval India Full Length </h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem", "flexGrow": "1"}}>Detailed 38-page question paper covering Ancient and Medieval Indian History, art and culture. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "flexWrap": "wrap"}}>
                  <span style={{"fontSize": "0.78rem", "color": "var(--color-text-secondary)", "fontWeight": "600"}}>38-Page Paper • PDF</span>
                  <a href="/assets/Test%20Series/Test%20No%2031%20Ancient%20and%20Medieval%20full%20Length.pdf" target="_blank" rel="noopener noreferrer" className="btn btn--small btn--burgundy" style={{"display": "inline-flex", "alignItems": "center", "gap": "0.35rem", "whiteSpace": "nowrap"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="View Test Paper (PDF)">View Test Paper (PDF)</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "1.75rem", "background": "#FFFFFF", "display": "flex", "flexDirection": "column", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 4px 16px rgba(0, 0, 0, 0.03)"}}>
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "marginBottom": "1rem", "flexWrap": "wrap"}}>
                  <span style={{"background": "#1E293B", "color": "#FFFFFF", "fontSize": "0.72rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "letterSpacing": "0.03em"}}>Comprehensive Test </span>
                  <span style={{"fontSize": "0.72rem", "fontWeight": "700", "color": "#8C6B2D", "background": "#FBF6EC", "border": "1px solid rgba(179, 142, 70, 0.3)", "padding": "0.18rem 0.55rem", "borderRadius": "9999px", "letterSpacing": "0.02em"}}>TEST 31 </span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.6rem", "fontSize": "1.12rem", "lineHeight": "1.35"}}>Test 31: CSAT Comprehensive 01 Result </h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem", "flexGrow": "1"}}>Merit roster, score compilation and comparative evaluation results for CSAT Mock Test 01. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "flexWrap": "wrap"}}>
                  <span style={{"fontSize": "0.78rem", "color": "var(--color-text-secondary)", "fontWeight": "600"}}>Merit Roster • PDF</span>
                  <a href="/assets/Test%20Series/TEST%20NO%2031%20CSAT%20COMPRENSIVE%2001%20RESULT.pdf" target="_blank" rel="noopener noreferrer" className="btn btn--small btn--burgundy" style={{"display": "inline-flex", "alignItems": "center", "gap": "0.35rem", "whiteSpace": "nowrap"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="View Test Paper (PDF)">View Test Paper (PDF)</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "1.75rem", "background": "#FFFFFF", "display": "flex", "flexDirection": "column", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 4px 16px rgba(0, 0, 0, 0.03)"}}>
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "marginBottom": "1rem", "flexWrap": "wrap"}}>
                  <span style={{"background": "#1E293B", "color": "#FFFFFF", "fontSize": "0.72rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "letterSpacing": "0.03em"}}>Comprehensive Test </span>
                  <span style={{"fontSize": "0.72rem", "fontWeight": "700", "color": "#8C6B2D", "background": "#FBF6EC", "border": "1px solid rgba(179, 142, 70, 0.3)", "padding": "0.18rem 0.55rem", "borderRadius": "9999px", "letterSpacing": "0.02em"}}>TEST 33 </span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.6rem", "fontSize": "1.12rem", "lineHeight": "1.35"}}>Test 33: GS Comprehensive 01 </h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem", "flexGrow": "1"}}>Full-scale 45-page General Studies Comprehensive Mock Test 01 simulating MPSC Prelims format. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "flexWrap": "wrap"}}>
                  <span style={{"fontSize": "0.78rem", "color": "var(--color-text-secondary)", "fontWeight": "600"}}>45-Page Paper • PDF</span>
                  <a href="/assets/Test%20Series/Test%2033%20GS%20comprehensive%2001.pdf" target="_blank" rel="noopener noreferrer" className="btn btn--small btn--burgundy" style={{"display": "inline-flex", "alignItems": "center", "gap": "0.35rem", "whiteSpace": "nowrap"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="View Test Paper (PDF)">View Test Paper (PDF)</span>
                    </span>
                  </a>
                </div>
              </article>
              <article className="card-bespoke" style={{"padding": "1.75rem", "background": "#FFFFFF", "display": "flex", "flexDirection": "column", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 4px 16px rgba(0, 0, 0, 0.03)"}}>
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "marginBottom": "1rem", "flexWrap": "wrap"}}>
                  <span style={{"background": "#1E293B", "color": "#FFFFFF", "fontSize": "0.72rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.25rem 0.65rem", "borderRadius": "4px", "letterSpacing": "0.03em"}}>Comprehensive Test </span>
                  <span style={{"fontSize": "0.72rem", "fontWeight": "700", "color": "#8C6B2D", "background": "#FBF6EC", "border": "1px solid rgba(179, 142, 70, 0.3)", "padding": "0.18rem 0.55rem", "borderRadius": "9999px", "letterSpacing": "0.02em"}}>TEST 37 </span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.6rem", "fontSize": "1.12rem", "lineHeight": "1.35"}}>Test 37: GS Comprehensive 02 </h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem", "flexGrow": "1"}}>40-page MPSC General Studies Comprehensive Mock Test 02 with full syllabus coverage and solutions. </p>
                <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1rem", "marginTop": "auto", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "0.5rem", "flexWrap": "wrap"}}>
                  <span style={{"fontSize": "0.78rem", "color": "var(--color-text-secondary)", "fontWeight": "600"}}>40-Page Paper • PDF</span>
                  <a href="/assets/Test%20Series/Test%2037%20GS%20comprehensive.pdf" target="_blank" rel="noopener noreferrer" className="btn btn--small btn--burgundy" style={{"display": "inline-flex", "alignItems": "center", "gap": "0.35rem", "whiteSpace": "nowrap"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="View Test Paper (PDF)">View Test Paper (PDF)</span>
                    </span>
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
        defaultMaterial="Prelims & Mains Test Series Papers"
      />
    </MainLayout>
  );
}
