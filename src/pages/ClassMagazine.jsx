import React from 'react';
import '../styles/class-material.css';
import MainLayout from '../layouts/MainLayout';
import { MaterialOrderSection } from '../components/sections/CourseConsultationSection';
import AppPromoBanner from '../components/common/AppPromoBanner';

export default function ClassMagazine() {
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
              <span data-fit-txt="">CLASS MAGAZINE</span>
            </h1>
          </div>
          <div className="flagship-banner__txt">
            <p className="flagship-banner__txt-col">
Monthly Current Affairs Editions
              <br />
English & Marathi Publications 
            </p>
            <p className="flagship-banner__txt-col">
MPSC & UPSC Focused Digests
              <br />
In-Depth Editorial Analysis 
            </p>
          </div>
        </div>
      </section>

      <section className="section-pillars pv-large bg-colorway-dark-beige">
        <div className="section section--large">
          <div className="section-header" style={{"textAlign": "center", "marginBottom": "2.5rem"}}>
            <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Academy Periodicals</span>
            <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem"}}>Monthly Current Affairs Magazine</h2>
            <p className="lead" style={{"maxWidth": "720px", "margin": "0.75rem auto 0", "fontSize": "1rem", "color": "var(--color-text-muted)"}}>Access curated monthly academy current affairs editions available in both English and Marathi mediums. </p>
          </div>
          <div className="material-section-block" id="class-magazine" style={{"scrollMarginTop": "110px"}}>
            <div style={{"borderLeft": "4px solid var(--color-gold)", "paddingLeft": "1.25rem", "marginBottom": "1.75rem"}}>
              <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Section 02</span>
              <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.25rem"}}>Class Magazine</h2>
              <p style={{"color": "var(--color-text-secondary)", "fontSize": "1rem", "marginTop": "0.5rem", "maxWidth": "800px", "lineHeight": "1.6"}}>Lakshya Academy's monthly current affairs compendiums edited specifically for Maharashtra competitive examinations featuring state schemes, policy developments, and practice MCQs. </p>
            </div>
            <div className="magazine-single-wrap" style={{"maxWidth": "880px", "margin": "0 auto"}}>
              <article className="card-bespoke" style={{"padding": "2.25rem 2rem 2rem", "background": "#fff", "display": "flex", "flexDirection": "column", "borderRadius": "20px", "border": "1px solid rgba(197, 160, 89, 0.35)", "boxShadow": "0 12px 36px rgba(15, 30, 54, 0.06)"}}>
                <div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "marginBottom": "0.85rem", "flexWrap": "wrap", "gap": "0.5rem"}}>
                  <span style={{"background": "var(--color-gold)", "color": "var(--color-slate)", "fontSize": "0.75rem", "fontWeight": "700", "textTransform": "uppercase", "padding": "0.3rem 0.85rem", "borderRadius": "9999px", "letterSpacing": "0.02em"}}>Monthly Compendium </span>
                  <span style={{"background": "rgba(15, 30, 54, 0.06)", "color": "var(--color-slate)", "fontSize": "0.74rem", "fontWeight": "700", "padding": "0.28rem 0.75rem", "borderRadius": "6px"}}>October 2026 Edition </span>
                </div>
                <h3 className="h4" style={{"color": "var(--color-slate)", "marginBottom": "0.5rem", "fontSize": "1.45rem", "fontWeight": "800", "lineHeight": "1.25"}}>Lakshya Current Affairs Monthly Edition</h3>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "1.5rem", "fontSize": "0.88rem", "maxWidth": "760px"}}>Comprehensive monthly analysis covering Maharashtra government policies, national milestones, international events, economic indicators, and sports achievements with 100 practice MCQs. </p>
                <div className="magazine-editions-showcase" style={{"display": "grid", "gridTemplateColumns": "1fr 1fr", "gap": "1.75rem", "marginTop": "auto", "paddingTop": "1.5rem", "borderTop": "1px solid var(--color-border-subtle)", "alignItems": "stretch"}}>
                  <div className="magazine-edition-col">
                    <div style={{"marginBottom": "0.65rem", "width": "100%"}}>
                      <span style={{"display": "inline-block", "background": "#0F1E36", "color": "#FFFFFF", "fontSize": "0.72rem", "fontWeight": "700", "padding": "0.25rem 0.75rem", "borderRadius": "9999px", "letterSpacing": "0.01em", "boxShadow": "0 2px 6px rgba(15,30,54,0.15)"}}>October 2026 </span>
                    </div>
                    <a href="/assets/magazine/Lakshya%20IAS_October%20-2026_Monthly%20Current%20Affairs%20Magazine%20(English-org).pdf" target="_blank" rel="noopener noreferrer" className="magazine-cover-link" title="Open Lakshya Current Affairs October 2026 English Edition PDF" aria-label="Open Lakshya Current Affairs October 2026 English Edition PDF">
                      <img src="/assets/magazine/magazine-cover-oct-2026-en.jpg" alt="Lakshya Current Affairs October 2026 English Edition Magazine Cover" className="magazine-cover-img" loading="lazy" width="667" height="1000" decoding="async" />
                    </a>
                    <a href="/assets/magazine/Lakshya%20IAS_October%20-2026_Monthly%20Current%20Affairs%20Magazine%20(English-org).pdf" target="_blank" rel="noopener noreferrer" className="magazine-action-btn magazine-action-btn--en">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                      </svg>
                      <span data-txt="Read English Magazine">Read English Magazine</span>
                    </a>
                  </div>
                  <div className="magazine-edition-col">
                    <div style={{"marginBottom": "0.65rem", "width": "100%"}}>
                      <span style={{"display": "inline-block", "background": "#8B1E1E", "color": "#FFFFFF", "fontSize": "0.72rem", "fontWeight": "700", "padding": "0.25rem 0.75rem", "borderRadius": "9999px", "letterSpacing": "0.01em", "boxShadow": "0 2px 6px rgba(139,30,30,0.15)"}}>ऑक्टोबर २०२६ </span>
                    </div>
                    <a href="/assets/magazine/LAKSHYA%20IAS_October%20-2026_Monthly%20Current%20Affairs%20Magazine%20(Marathi-org).pdf" target="_blank" rel="noopener noreferrer" className="magazine-cover-link" title="लक्ष्य चालू घडामोडी ऑक्टोबर २०२६ मराठी मासिक पीडीएफ उघडा" aria-label="लक्ष्य चालू घडामोडी ऑक्टोबर २०२६ मराठी मासिक पीडीएफ उघडा">
                      <img src="/assets/magazine/magazine-cover-oct-2026-mr.jpg" alt="Lakshya Career Academy Monthly Current Affairs Magazine Cover" className="magazine-cover-img" loading="lazy" width="667" height="1000" decoding="async" />
                    </a>
                    <a href="/assets/magazine/LAKSHYA%20IAS_October%20-2026_Monthly%20Current%20Affairs%20Magazine%20(Marathi-org).pdf" target="_blank" rel="noopener noreferrer" className="magazine-action-btn magazine-action-btn--mr">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                      </svg>
                      <span data-txt="मराठी मासिक वाचा">मराठी मासिक वाचा</span>
                    </a>
                  </div>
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
        defaultMaterial="Monthly Current Affairs Magazine"
      />
    </MainLayout>
  );
}
