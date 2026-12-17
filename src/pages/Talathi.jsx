import React from 'react';
import MainLayout from '../layouts/MainLayout';
import CourseTabsSection from '../components/sections/CourseTabsSection';
import { CourseConsultationSection } from '../components/sections/CourseConsultationSection';
import FinalCtaBanner from '../components/common/FinalCtaBanner';
import { useUI } from '../context/UIContext';

const COURSE_NAME = "Talathi Bharti Examination";

export default function Talathi() {
  const { openEnquiry } = useUI();

  const tabs = [
    {
      id: "tab-pane-about",
      label: "About Exam",
      content: (
      <>
        <div style={{"background": "var(--color-bg-light-orange)", "borderLeft": "4px solid var(--color-gold)", "padding": "1.5rem", "borderRadius": "8px", "marginBottom": "2rem"}}>
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Overview</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.35rem", "marginBottom": "0.75rem"}}>Talathi (Revenue Department) Selection</h2>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "marginBottom": "0.75rem", "lineHeight": "1.6"}}>A Talathi is a village-level revenue officer working under the Maharashtra Revenue Department and District Collectorate. Key responsibilities include maintaining 7/12 (Satbara) land records, revenue collection, crop assessment (Pik Pahani), panchnama documentation, and certifying government certificates. </p>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "lineHeight": "1.6", "margin": "0"}}>The examination structure comprises a 200-mark written examination across two comprehensive papers (Paper 1: Languages & Paper 2: General Studies & Revenue Administration), determining direct cadre merit with no interview. </p>
        </div>
        <div className="grid grid-2" style={{"gap": "1.5rem"}}>
          <div style={{"background": "#fff", "padding": "1.75rem", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
            <strong style={{"color": "var(--color-primary-burgundy)", "fontSize": "1.1rem", "display": "block", "marginBottom": "0.5rem"}}>Two-Paper 400M Structure</strong>
            <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "margin": "0"}}>MPSC Combine Group B & Group C Mains pattern: Paper 1 (Languages & General Knowledge) and Paper 2 (Aptitude & Post Knowledge) for 400 total marks.</p>
          </div>
          <div style={{"background": "#fff", "padding": "1.75rem", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
            <strong style={{"color": "var(--color-primary-burgundy)", "fontSize": "1.1rem", "display": "block", "marginBottom": "0.5rem"}}>Direct Cadre Merit Selection</strong>
            <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "margin": "0"}}>Transparent merit-based appointment directly allocated to district cadres without an oral interview.</p>
          </div>
        </div>
      </>
      )
    },
    {
      id: "tab-pane-scheme",
      label: "Mains Exam Scheme",
      content: (
      <>
        <div style={{"marginBottom": "1.5rem"}}>
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Examination Structure</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem", "marginBottom": "1.5rem"}}>Talathi Mains 200-Mark Examination Scheme</h2>
          <div className="grid grid-2" style={{"gap": "1.5rem"}}>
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
                <li>General Studies, Intelligence & Aptitude (30 Marks)</li>
                <li>Maharashtra Geography, RTI Act & District Administration (40 Marks)</li>
                <li>100 Objective Questions | 1 Hour Duration</li>
              </ul>
            </div>
          </div>
        </div>
      </>
      )
    },
    {
      id: "tab-pane-eligibility",
      label: "Eligibility & Criteria",
      content: (
      <>
        <div style={{"background": "#fff", "padding": "2.5rem", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.03)"}}>
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Eligibility</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem", "marginBottom": "1.5rem"}}>Eligibility & Qualification Criteria</h2>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "1rem"}}>
            <div style={{"paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)"}}>• Educational Requirement:</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "display": "block", "marginTop": "0.25rem"}}>Graduation degree in any discipline from a recognized University. Final year appearing candidates eligible as per notification terms.</span>
            </div>
            <div style={{"paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)"}}>• Computer Literacy:</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "display": "block", "marginTop": "0.25rem"}}>MS-CIT or equivalent computer certification (can be submitted within 2 years of appointment if selected).</span>
            </div>
            <div style={{"paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)"}}>• Language Requirement:</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "display": "block", "marginTop": "0.25rem"}}>Must have studied Marathi language up to 10th / SSC level or equivalent standard.</span>
            </div>
            <div>
              <strong style={{"color": "var(--color-primary-burgundy)"}}>• Age Parameters:</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "display": "block", "marginTop": "0.25rem"}}>Open Category: 19 to 38 Years | Reserved Categories: 19 to 43 Years.</span>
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
          <picture className="flagship-banner__img flagship-banner__img--talathi">
            <img className="img-full flagship-banner__img-talathi" src="/assets/img/courses/talathi-bharti-hero.jpg" alt="Talathi Bharti Coaching at Lakshya Career Academy" width="1024" height="439" decoding="async" fetchPriority="high" />
          </picture>
          <span className="flagship-banner__header-txt">
            <span className="pulse-indicator" style={{"marginRight": "6px"}} />
 Revenue Department Recruitment • District Cadre 
          </span>
          <div className="flagship-banner__content txt-colorway-light">
            <h1 className="flagship-banner__title">
              <span data-fit-txt="">TALATHI BHARTI</span>
            </h1>
          </div>
          <div className="flagship-banner__txt">
            <p className="flagship-banner__txt-col">
Village Revenue Administration
              <br />
Land Records & Rural Governance 
            </p>
            <p className="flagship-banner__txt-col">
Mains 200 Marks Blueprint
              <br />
Direct Cadre Merit Selection 
            </p>
          </div>
        </div>
      </section>

      <section className="section-text-content pv-large bg-colorway-beige">
        <div className="section section--medium">
          <div className="content txt-center" data-animate="fade">
            <span className="txt-script" style={{"marginBottom": "0.5rem"}}>Revenue Administration</span>
            <p style={{"marginBottom": "2rem"}}>
              <span className="h4" style={{"color": "var(--color-slate)", "fontWeight": "500"}}>"The Talathi is the essential grassroots executive of Maharashtra's revenue and land records administration." </span>
            </p>
            <p className="lead">Following qualification in the preliminary screening examination, candidates appear for the Talathi Mains examination. Lakshya Career Academy provides an intensive curriculum concentrating on Paper 1 (Marathi & English languages) and Paper 2 (General Studies, Maharashtra Land Revenue Code, and District Administration), alongside high-frequency test series to ensure top district ranks. </p>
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
                <h2 className="h4" style={{"color": "var(--color-slate)", "marginTop": "0.25rem", "marginBottom": "1rem"}}>Talathi Specialist Batch</h2>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "marginBottom": "1.5rem", "lineHeight": "1.6"}}>Small batch of 30 students with daily mock drills and hard copy study books. </p>
                <div style={{"background": "var(--color-bg-light-orange)", "padding": "1.25rem", "borderRadius": "6px", "marginBottom": "1.5rem", "fontSize": "0.85rem"}}>
                  <div style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem"}}>
                    <strong>Cohort Size:</strong>
 
                    <span>30 Students (Strict)</span>
                  </div>
                  <div style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem"}}>
                    <strong>Pattern:</strong>
 
                    <span>Mains 200M (Paper 1 & 2)</span>
                  </div>
                  <div style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem"}}>
                    <strong>PYQ Bank:</strong>
 
                    <span>All District Papers</span>
                  </div>
                  <div style={{"display": "flex", "justifyContent": "space-between"}}>
                    <strong>Books:</strong>
 
                    <span>Hardcopy Digests</span>
                  </div>
                </div>
                <div style={{"display": "flex", "flexDirection": "column", "gap": "0.75rem"}}>
                  <a href="#popover-start-your-journey" onClick={(e) => { e.preventDefault(); openEnquiry(COURSE_NAME); }} className="btn btn--regular btn--burgundy btn--full">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Enquire for Admission">Enquire for Admission</span>
                    </span>
                  </a>
                  <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Academy%2C%20I%20want%20to%20enquire%20about%20Talathi%20Bharti." target="_blank" className="btn btn--regular btn--gold btn--full">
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
        heading="Book a Talathi Consultation"
        description="Meet founder directors Atul Nikumbh & Nishant Pawar at our Pandit Colony campus in Nashik for a diagnostic MPSC syllabus discussion and course roadmap."
        defaultCourse={COURSE_NAME}
        submitLabel="Request Talathi Strategy Call 📞"
      />

      <FinalCtaBanner defaultCourse={COURSE_NAME} />
    </MainLayout>
  );
}
