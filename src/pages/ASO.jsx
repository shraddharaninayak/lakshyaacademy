import React from 'react';
import MainLayout from '../layouts/MainLayout';
import CourseTabsSection from '../components/sections/CourseTabsSection';
import { CourseConsultationSection } from '../components/sections/CourseConsultationSection';
import FinalCtaBanner from '../components/common/FinalCtaBanner';
import { useUI } from '../context/UIContext';

const COURSE_NAME = "ASO Mains Examination";

export default function ASO() {
  const { openEnquiry } = useUI();

  const tabs = [
    {
      id: "tab-pane-about",
      label: "About Exam",
      content: (
      <>
        <div style={{"background": "var(--color-bg-light-orange)", "borderLeft": "4px solid var(--color-gold)", "padding": "1.5rem", "borderRadius": "8px", "marginBottom": "2rem"}}>
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Overview</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.35rem", "marginBottom": "0.75rem"}}>Assistant Section Officer (ASO) Cadre</h2>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "marginBottom": "0.75rem", "lineHeight": "1.6"}}>Assistant Section Officers (ASO) serve in the Maharashtra State Secretariat (Mantralaya) in Mumbai, the Maharashtra Public Service Commission (MPSC) office, and the Maharashtra Legislature Secretariat. </p>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "lineHeight": "1.6", "margin": "0"}}>They play a pivotal role in administrative file processing, cabinet drafting, constitutional compliance, policy formulation, and state legislative affairs. </p>
        </div>
        <div style={{"background": "#fff", "padding": "1.75rem", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
          <strong style={{"color": "var(--color-primary-burgundy)", "fontSize": "1.1rem", "display": "block", "marginBottom": "0.5rem"}}>Mantralaya Postings</strong>
          <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "margin": "0"}}>Direct administrative desk role in Maharashtra State Secretariat handling key department portfolios.</p>
        </div>
      </>
      )
    },
    {
      id: "tab-pane-structure",
      label: "Examination Structure",
      content: (
      <>
        <div style={{"marginBottom": "1.5rem"}}>
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Marks Architecture</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem", "marginBottom": "0.75rem"}}>ASO Examination Structure</h2>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "marginBottom": "1.5rem", "lineHeight": "1.6"}}>The Assistant Section Officer (ASO) selection is based entirely on the 200-mark Mains written examination. There is no interview stage; final merit is determined solely by written performance. </p>
          <div className="grid grid-2" style={{"gap": "1.5rem", "marginBottom": "1.5rem"}}>
            <div style={{"background": "#fff", "padding": "2rem", "borderRadius": "8px", "borderLeft": "4px solid var(--color-primary-burgundy)", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
              <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "1rem"}}>
                <h3 className="h4" style={{"color": "var(--color-primary-burgundy)", "margin": "0"}}>Paper 1: Languages</h3>
                <span style={{"background": "var(--color-primary-burgundy)", "color": "#fff", "fontSize": "0.8rem", "fontWeight": "700", "padding": "0.25rem 0.6rem", "borderRadius": "3px"}}>100 Marks</span>
              </div>
              <ul style={{"fontSize": "0.9rem", "lineHeight": "1.8", "color": "var(--color-text-secondary)", "paddingLeft": "1.25rem", "margin": "0"}}>
                <li>Marathi Grammar, Sandhi, Samas & Vocabulary (50 Marks)</li>
                <li>English Grammar, Sentence Structure & Usage (50 Marks)</li>
                <li>100 Objective Questions | 1 Hour Duration</li>
              </ul>
            </div>
            <div style={{"background": "#fff", "padding": "2rem", "borderRadius": "8px", "borderLeft": "4px solid var(--color-gold)", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
              <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "1rem"}}>
                <h3 className="h4" style={{"color": "var(--color-slate)", "margin": "0"}}>Paper 2: General Studies</h3>
                <span style={{"background": "var(--color-gold)", "color": "var(--color-slate)", "fontSize": "0.8rem", "fontWeight": "700", "padding": "0.25rem 0.6rem", "borderRadius": "3px"}}>100 Marks</span>
              </div>
              <ul style={{"fontSize": "0.9rem", "lineHeight": "1.8", "color": "var(--color-text-secondary)", "paddingLeft": "1.25rem", "margin": "0"}}>
                <li>Indian Constitution, Governance & RTI Act 2005</li>
                <li>100 Objective Questions | 1 Hour Duration</li>
              </ul>
            </div>
          </div>
          <div style={{"background": "var(--color-bg-light-orange)", "border": "1px solid var(--color-border-subtle)", "borderRadius": "6px", "padding": "1.25rem 1.5rem", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "flexWrap": "wrap", "gap": "0.75rem"}}>
            <div>
              <strong style={{"color": "var(--color-slate)", "fontSize": "1rem"}}>Final Selection Merit Total:</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "marginLeft": "0.35rem"}}>Paper 1 (100M) + Paper 2 (100M) • Direct Cadre Merit (No Interview)</span>
            </div>
            <span style={{"fontSize": "1.15rem", "fontWeight": "800", "color": "var(--color-primary-burgundy)"}}>200 Marks Total</span>
          </div>
        </div>
      </>
      )
    },
    {
      id: "tab-pane-syllabus",
      label: "Syllabus & Statutes",
      content: (
      <>
        <div style={{"background": "#fff", "padding": "2.5rem", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.03)"}}>
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Syllabus Matrix</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem", "marginBottom": "1.5rem"}}>All Core Subjects & Statutes Covered</h2>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "1rem"}}>
            <div style={{"paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)"}}>• Current Affairs:</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "display": "block", "marginTop": "0.25rem"}}>National and international events with high relevance to state governance and cabinet decisions.</span>
            </div>
            <div style={{"paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)"}}>• Intelligence & Reasoning:</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "display": "block", "marginTop": "0.25rem"}}>Critical decision-making, pattern comprehension, and logical deduction for administrative tasks.</span>
            </div>
            <div style={{"paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)"}}>• Indian Constitution & Constitutional Amendments:</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "display": "block", "marginTop": "0.25rem"}}>Union & State Executive, Legislative procedure, Governor powers, and landmark judicial cases.</span>
            </div>
            <div>
              <strong style={{"color": "var(--color-primary-burgundy)"}}>• State Government Administration & Governance:</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "display": "block", "marginTop": "0.25rem"}}>Rules of Business, executive hierarchy, administrative file movement procedures, and district coordination.</span>
            </div>
          </div>
        </div>
      </>
      )
    }
  ];

  return (
    <MainLayout>
      <section className="section-flagship-banner">
        <div className="flagship-banner flagship-banner--aso" data-parallax="">
          <picture className="flagship-banner__img flagship-banner__img--aso">
            <img className="img-full flagship-banner__img-aso" src="/assets/img/courses/aso-mains-hero.png" alt="ASO Mains Preparation - Mantralaya Secretariat Cadre at Lakshya Career Academy" width="1024" height="440" decoding="async" fetchPriority="high" />
          </picture>
          <span className="flagship-banner__header-txt">
            <span className="pulse-indicator" style={{"marginRight": "6px"}} />
 Mantralaya Secretariat Cadre • Mumbai 
          </span>
          <h1 className="visually-hidden">ASO MAINS</h1>
          <div className="flagship-banner__txt">
            <p className="flagship-banner__txt-col">Indian Constitution & Governance </p>
            <p className="flagship-banner__txt-col">
200 Marks Written Mastery
              <br />
Direct Cadre Merit Selection 
            </p>
          </div>
        </div>
      </section>

      <section className="section-text-content pv-large bg-colorway-beige">
        <div className="section section--medium">
          <div className="content txt-center" data-animate="fade">
            <span className="txt-script" style={{"marginBottom": "0.5rem"}}>State Secretariat Administration</span>
            <p style={{"marginBottom": "2rem"}}>
              <span className="h4" style={{"color": "var(--color-slate)", "fontWeight": "500"}}>"Assistant Section Officers form the core administrative engine at Mantralaya, executing government policy, cabinet notes, and statutory files." </span>
            </p>
            <p className="lead">The Lakshya Career Academy provides specialized coaching for the ASO Main examination focusing extensively on the Indian Constitution, Central and State administrative relationships, Mantralaya office procedures, and high-accuracy language papers. </p>
          </div>
        </div>
      </section>

      <section className="section-blueprint pv-large bg-colorway-dark-beige">
        <div className="section section--large">
          <div className="grid" style={{"gridTemplateColumns": "2fr 1fr", "gap": "3.5rem", "alignItems": "flex-start"}}>
            <div>
              <CourseTabsSection tabs={tabs} />
            </div>
            <aside style={{"position": "sticky", "top": "120px"}}>
              <div style={{"background": "#fff", "borderRadius": "8px", "padding": "2rem", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 15px 40px rgba(0,0,0,0.06)"}}>
                <span className="txt-uppercase-cap" style={{"color": "var(--color-primary-burgundy)"}}>Admissions Open</span>
                <h2 className="h4" style={{"color": "var(--color-slate)", "marginTop": "0.25rem", "marginBottom": "1rem"}}>ASO Mains Specialist Batch</h2>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "marginBottom": "1.5rem", "lineHeight": "1.6"}}>Master Constitution and Governance with senior faculty at Pandit Colony. </p>
                <div style={{"background": "var(--color-bg-light-orange)", "padding": "1.25rem", "borderRadius": "6px", "marginBottom": "1.5rem", "fontSize": "0.85rem"}}>
                  <div style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem"}}>
                    <strong>Cohort Size:</strong>
 
                    <span>30 Students (Strict)</span>
                  </div>
                  <div style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem"}}>
                    <strong>Polity Focus:</strong>
 
                    <span>Full Constitution Mastery</span>
                  </div>
                  <div style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem"}}>
                    <strong>Test Series:</strong>
 
                    <span>15-Day Milestone Cycle</span>
                  </div>
                  <div style={{"display": "flex", "justifyContent": "space-between"}}>
                    <strong>Mentorship:</strong>
 
                    <span>By Founder Directors</span>
                  </div>
                </div>
                <div style={{"display": "flex", "flexDirection": "column", "gap": "0.75rem"}}>
                  <a href="#popover-start-your-journey" onClick={(e) => { e.preventDefault(); openEnquiry(COURSE_NAME); }} className="btn btn--regular btn--burgundy btn--full">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Enquire for Admission">Enquire for Admission</span>
                    </span>
                  </a>
                  <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Academy%2C%20I%20want%20to%20enquire%20about%20ASO%20Mains." target="_blank" className="btn btn--regular btn--gold btn--full">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="WhatsApp Concierge">WhatsApp Concierge</span>
                    </span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CourseConsultationSection
        heading="Book an ASO Mains Consultation"
        description="Meet founder directors Atul Nikumbh & Nishant Pawar at our Pandit Colony campus in Nashik for a diagnostic MPSC syllabus discussion and course roadmap."
        defaultCourse={COURSE_NAME}
        submitLabel="Request ASO Strategy Call 📞"
      />

      <FinalCtaBanner defaultCourse={COURSE_NAME} />
    </MainLayout>
  );
}
