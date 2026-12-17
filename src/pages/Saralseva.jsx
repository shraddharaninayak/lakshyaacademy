import React from 'react';
import MainLayout from '../layouts/MainLayout';
import CourseTabsSection from '../components/sections/CourseTabsSection';
import { CourseConsultationSection } from '../components/sections/CourseConsultationSection';
import FinalCtaBanner from '../components/common/FinalCtaBanner';
import { useUI } from '../context/UIContext';

const COURSE_NAME = "Saralseva Direct Recruitment";

export default function Saralseva() {
  const { openEnquiry } = useUI();

  const tabs = [
    {
      id: "tab-pane-about",
      label: "About Exam",
      content: (
      <>
        <div style={{"background": "var(--color-bg-light-orange)", "borderLeft": "4px solid var(--color-gold)", "padding": "1.5rem", "borderRadius": "8px", "marginBottom": "2rem"}}>
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Overview</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.35rem", "marginBottom": "0.75rem"}}>Saralseva Direct Recruitment Examinations</h2>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "marginBottom": "0.75rem", "lineHeight": "1.6"}}>Saralseva encompasses direct government recruitment across various departments in Maharashtra including Zilla Parishad, Municipal Corporations (BMC), Revenue, Public Health, Land Records, and Forest Department. </p>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "lineHeight": "1.6", "margin": "0"}}>The examination is typically conducted via single-stage online computer-based tests (TCS/IBPS pattern) evaluating candidates on 4 core subjects for a total of 200 marks. </p>
        </div>
        <div className="grid grid-2" style={{"gap": "1.5rem"}}>
          <div style={{"background": "#fff", "padding": "1.75rem", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
            <strong style={{"color": "var(--color-primary-burgundy)", "fontSize": "1.1rem", "display": "block", "marginBottom": "0.5rem"}}>Single Stage Selection</strong>
            <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "margin": "0"}}>Direct merit ranking through standardized 100 question / 200 marks objective examination.</p>
          </div>
          <div style={{"background": "#fff", "padding": "1.75rem", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
            <strong style={{"color": "var(--color-primary-burgundy)", "fontSize": "1.1rem", "display": "block", "marginBottom": "0.5rem"}}>TCS / IBPS Standard Tests</strong>
            <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "margin": "0"}}>Daily speed calculation tests, grammar drills, and computer lab mock test simulation.</p>
          </div>
        </div>
      </>
      )
    },
    {
      id: "tab-pane-pattern",
      label: "Examination Pattern",
      content: (
      <>
        <div style={{"marginBottom": "1.5rem"}}>
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Examination Matrix</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem", "marginBottom": "1.5rem"}}>200 Marks 4-Subject Distribution</h2>
          <div className="grid grid-2" style={{"gap": "1.5rem"}}>
            <div style={{"background": "#fff", "padding": "2rem", "borderRadius": "8px", "borderLeft": "4px solid var(--color-primary-burgundy)", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
              <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "0.5rem"}}>
                <strong style={{"color": "var(--color-slate)", "fontSize": "1.1rem"}}>Marathi (मराठी व्याकरण)</strong>
                <span style={{"background": "var(--color-primary-burgundy)", "color": "#fff", "fontSize": "0.75rem", "fontWeight": "700", "padding": "0.2rem 0.5rem", "borderRadius": "3px"}}>50 Marks</span>
              </div>
              <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "margin": "0"}}>25 Questions: Grammar, Sandhi, Samas, vocabulary, idioms, sentence correction & comprehension. </p>
            </div>
            <div style={{"background": "#fff", "padding": "2rem", "borderRadius": "8px", "borderLeft": "4px solid var(--color-gold)", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
              <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "0.5rem"}}>
                <strong style={{"color": "var(--color-slate)", "fontSize": "1.1rem"}}>English Language</strong>
                <span style={{"background": "var(--color-gold)", "color": "var(--color-slate)", "fontSize": "0.75rem", "fontWeight": "700", "padding": "0.2rem 0.5rem", "borderRadius": "3px"}}>50 Marks</span>
              </div>
              <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "margin": "0"}}>25 Questions: Tenses, voice, vocabulary, synonyms/antonyms, prepositions & error spotting. </p>
            </div>
            <div style={{"background": "#fff", "padding": "2rem", "borderRadius": "8px", "borderLeft": "4px solid var(--color-slate)", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
              <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "0.5rem"}}>
                <strong style={{"color": "var(--color-slate)", "fontSize": "1.1rem"}}>General Knowledge (सामान्य ज्ञान)</strong>
                <span style={{"background": "var(--color-slate)", "color": "#fff", "fontSize": "0.75rem", "fontWeight": "700", "padding": "0.2rem 0.5rem", "borderRadius": "3px"}}>50 Marks</span>
              </div>
              <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "margin": "0"}}>25 Questions: Maharashtra History, Geography, Indian Polity, Current Affairs & General Science. </p>
            </div>
            <div style={{"background": "#fff", "padding": "2rem", "borderRadius": "8px", "borderLeft": "4px solid var(--color-primary-burgundy)", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
              <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "0.5rem"}}>
                <strong style={{"color": "var(--color-slate)", "fontSize": "1.1rem"}}>Maths & Reasoning (अंकगणित)</strong>
                <span style={{"background": "var(--color-primary-burgundy)", "color": "#fff", "fontSize": "0.75rem", "fontWeight": "700", "padding": "0.2rem 0.5rem", "borderRadius": "3px"}}>50 Marks</span>
              </div>
              <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "margin": "0"}}>25 Questions: Quantitative aptitude, number series, coding-decoding, percentage & speed maths. </p>
            </div>
          </div>
        </div>
      </>
      )
    },
    {
      id: "tab-pane-eligibility",
      label: "Eligibility & Cadres",
      content: (
      <>
        <div style={{"background": "#fff", "padding": "2.5rem", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.03)"}}>
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Eligibility</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem", "marginBottom": "1.5rem"}}>Cadre Requirements & Eligibility</h2>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "1rem"}}>
            <div style={{"paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)"}}>• Clerk-cum-Typist:</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "display": "block", "marginTop": "0.25rem"}}>10th / 12th Passed or Graduate + MS-CIT certificate + Typing certificate (Marathi 30 wpm or English 40 wpm).</span>
            </div>
            <div style={{"paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)"}}>• Vanrakshak (Forest Guard):</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "display": "block", "marginTop": "0.25rem"}}>12th Standard Passed (Science, Maths, Geography or Economics subjects) + Physical ground qualifying test.</span>
            </div>
            <div>
              <strong style={{"color": "var(--color-primary-burgundy)"}}>• Age Limitations:</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "display": "block", "marginTop": "0.25rem"}}>Open Category: 18 to 38 Years | Reserved Categories: 18 to 43 Years (Departmental relaxations applicable).</span>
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
        <div className="flagship-banner" data-parallax="">
          <picture className="flagship-banner__img flagship-banner__img--saralseva">
            <img className="img-full flagship-banner__img-saralseva" src="/assets/img/courses/saralseva-bharti-hero.png" alt="Saralseva Bharti Coaching at Lakshya Career Academy" width="1024" height="455" decoding="async" fetchPriority="high" />
          </picture>
          <span className="flagship-banner__header-txt">
            <span className="pulse-indicator" style={{"marginRight": "6px"}} />
 Maharashtra Direct Recruitment • TCS & IBPS Pattern 
          </span>
          <div className="flagship-banner__content txt-colorway-light">
            <h1 className="flagship-banner__title">
              <span data-fit-txt="">SARALSEVA BHARTI</span>
            </h1>
          </div>
          <div className="flagship-banner__txt">
            <p className="flagship-banner__txt-col">
Clerk-Typist • Vanrakshak • ZP Staff
              <br />
Single-Stage 200M Selection 
            </p>
            <p className="flagship-banner__txt-col">
Marathi • English • GK • Maths
              <br />
Daily Speed & Accuracy Drills 
            </p>
          </div>
        </div>
      </section>

      <section className="section-text-content pv-large bg-colorway-beige">
        <div className="section section--medium">
          <div className="content txt-center" data-animate="fade">
            <span className="txt-script" style={{"marginBottom": "0.5rem"}}>State Direct Recruitment</span>
            <p style={{"marginBottom": "2rem"}}>
              <span className="h4" style={{"color": "var(--color-slate)", "fontWeight": "500"}}>"Saralseva recruitment requires unmatched speed and zero calculation errors across 100 high-density objective questions." </span>
            </p>
            <p className="lead">Saralseva represents the single-stage direct recruitment examination conducted for Group C and Group D government vacancies across Maharashtra departments: Clerk-cum-Typist, Vanrakshak (Forest Guard), Krushi Sevak, and Zilla Parishad cadres. Lakshya Career Academy delivers precision classroom drills designed specifically for the latest TCS and IBPS examination patterns. </p>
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
                <h2 className="h4" style={{"color": "var(--color-slate)", "marginTop": "0.25rem", "marginBottom": "1rem"}}>Saralseva Fast-Track</h2>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "marginBottom": "1.5rem", "lineHeight": "1.6"}}>Daily computer pattern mock tests, full syllabus notes, and personal doubt solving. </p>
                <div style={{"background": "var(--color-bg-light-orange)", "padding": "1.25rem", "borderRadius": "6px", "marginBottom": "1.5rem", "fontSize": "0.85rem"}}>
                  <div style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem"}}>
                    <strong>Cohort Size:</strong>
 
                    <span>30 Students (Strict)</span>
                  </div>
                  <div style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem"}}>
                    <strong>Exam Format:</strong>
 
                    <span>TCS & IBPS Drills</span>
                  </div>
                  <div style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem"}}>
                    <strong>Test Series:</strong>
 
                    <span>Daily Speed Drills</span>
                  </div>
                  <div style={{"display": "flex", "justifyContent": "space-between"}}>
                    <strong>Class Notes:</strong>
 
                    <span>Printed Formula Digests</span>
                  </div>
                </div>
                <div style={{"display": "flex", "flexDirection": "column", "gap": "0.75rem"}}>
                  <a href="#popover-start-your-journey" onClick={(e) => { e.preventDefault(); openEnquiry(COURSE_NAME); }} className="btn btn--regular btn--burgundy btn--full">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Enquire for Admission">Enquire for Admission</span>
                    </span>
                  </a>
                  <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Academy%2C%20I%20want%20to%20enquire%20about%20Saralseva." target="_blank" className="btn btn--regular btn--gold btn--full">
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
        heading="Book a Saralseva Consultation"
        description="Meet founder directors Atul Nikumbh & Nishant Pawar at our Pandit Colony campus in Nashik for a diagnostic MPSC syllabus discussion and course roadmap."
        defaultCourse={COURSE_NAME}
        submitLabel="Request Saralseva Strategy Call 📞"
      />

      <FinalCtaBanner defaultCourse={COURSE_NAME} />
    </MainLayout>
  );
}
