import React from 'react';
import MainLayout from '../layouts/MainLayout';
import CourseTabsSection from '../components/sections/CourseTabsSection';
import { CourseConsultationSection } from '../components/sections/CourseConsultationSection';
import FinalCtaBanner from '../components/common/FinalCtaBanner';
import { useUI } from '../context/UIContext';

const COURSE_NAME = "Sales Tax Inspector (STI) Mains";

export default function STI() {
  const { openEnquiry } = useUI();

  const tabs = [
    {
      id: "tab-pane-about",
      label: "About Exam",
      content: (
      <>
        <div style={{"background": "var(--color-bg-light-orange)", "borderLeft": "4px solid var(--color-gold)", "padding": "1.5rem", "borderRadius": "8px", "marginBottom": "2rem"}}>
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Overview</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.35rem", "marginBottom": "0.75rem"}}>State Tax Inspector (STI) Selection</h2>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "marginBottom": "0.75rem", "lineHeight": "1.6"}}>The State Tax Inspector (STI) operates under the Goods and Services Tax (GST) and Commercial Taxes Department of Maharashtra. This cadre is responsible for state revenue collection, tax audit scrutiny, enterprise assessments, and statutory tax compliance. </p>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "lineHeight": "1.6", "margin": "0"}}>The examination tests comprehensive proficiency in languages, General Studies, Indian Economy, Public Finance, Accountancy, and Commercial Taxation laws. </p>
        </div>
        <div style={{"background": "#fff", "padding": "1.75rem", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
          <strong style={{"color": "var(--color-primary-burgundy)", "fontSize": "1.1rem", "display": "block", "marginBottom": "0.5rem"}}>Economic Survey Focus</strong>
          <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "margin": "0"}}>Complete mastery of Maharashtra Economic Survey data, budgetary allocations, and state revenue trends.</p>
        </div>
      </>
      )
    },
    {
      id: "tab-pane-scheme",
      label: "Mains Exam Scheme",
      content: (
      <>
        <div>
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Examination Structure</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem", "marginBottom": "1.5rem"}}>STI Mains Examination Scheme</h2>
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
                <h3 className="h4" style={{"color": "var(--color-slate)", "margin": "0"}}>Combine Paper 2: Aptitude & Duties</h3>
                <span style={{"background": "var(--color-gold)", "color": "var(--color-slate)", "fontSize": "0.8rem", "fontWeight": "700", "padding": "0.25rem 0.6rem", "borderRadius": "3px"}}>200 Marks</span>
              </div>
              <p style={{"fontSize": "0.95rem", "color": "var(--color-slate)", "fontWeight": "600", "marginBottom": "0.75rem", "lineHeight": "1.4"}}>General Aptitude, Language Skills & Post Knowledge </p>
              <ul style={{"fontSize": "0.9rem", "lineHeight": "1.8", "color": "var(--color-text-secondary)", "paddingLeft": "1.25rem", "margin": "0 0 1rem 0"}}>
                <li>General Aptitude, Reasoning & Mental Ability</li>
                <li>Advanced Language Skills & Comprehension</li>
                <li>Knowledge required for the responsibilities of the post</li>
              </ul>
              <div style={{"fontSize": "0.88rem", "color": "var(--color-text-secondary)", "display": "flex", "flexWrap": "wrap", "gap": "1rem", "paddingTop": "0.75rem", "borderTop": "1px solid var(--color-border-subtle)"}}>
                <span>
Total Questions: 
                  <strong style={{"color": "var(--color-slate)"}}>100</strong>
                </span>
                <span>
Total Marks: 
                  <strong style={{"color": "var(--color-slate)"}}>200</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </>
      )
    },
    {
      id: "tab-pane-mentoring",
      label: "Mentoring Framework",
      content: (
      <>
        <div style={{"background": "#fff", "padding": "2.5rem", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.03)"}}>
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Lakshya Advantage</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem", "marginBottom": "1.5rem"}}>Specialized STI Mentoring Framework</h2>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "1.25rem"}}>
            <div style={{"display": "flex", "gap": "1rem", "alignItems": "flex-start"}}>
              <span style={{"color": "var(--color-primary-burgundy)", "fontWeight": "700", "fontSize": "1.2rem", "lineHeight": "1"}}>✓</span>
              <div>
                <strong style={{"color": "var(--color-slate)", "display": "block"}}>Economic Survey of Maharashtra Mastery:</strong>
                <span style={{"fontSize": "0.9rem", "color": "var(--color-text-secondary)"}}>Exclusive chapter-wise summary notes and statistical analysis tables updated for the latest fiscal year.</span>
              </div>
            </div>
            <div style={{"display": "flex", "gap": "1rem", "alignItems": "flex-start"}}>
              <span style={{"color": "var(--color-primary-burgundy)", "fontWeight": "700", "fontSize": "1.2rem", "lineHeight": "1"}}>✓</span>
              <div>
                <strong style={{"color": "var(--color-slate)", "display": "block"}}>Past 10 Years Question Bank (PYQ) Breakdown:</strong>
                <span style={{"fontSize": "0.9rem", "color": "var(--color-text-secondary)"}}>Topic-wise sorted questions with recurring theme markers and model answer explanations.</span>
              </div>
            </div>
            <div style={{"display": "flex", "gap": "1rem", "alignItems": "flex-start"}}>
              <span style={{"color": "var(--color-primary-burgundy)", "fontWeight": "700", "fontSize": "1.2rem", "lineHeight": "1"}}>✓</span>
              <div>
                <strong style={{"color": "var(--color-slate)", "display": "block"}}>15-Day Milestone Tests:</strong>
                <span style={{"fontSize": "0.9rem", "color": "var(--color-text-secondary)"}}>Rigorous mock exams under exact MPSC negative marking conditions with individualized weakness reports.</span>
              </div>
            </div>
            <div style={{"display": "flex", "gap": "1rem", "alignItems": "flex-start"}}>
              <span style={{"color": "var(--color-primary-burgundy)", "fontWeight": "700", "fontSize": "1.2rem", "lineHeight": "1"}}>✓</span>
              <div>
                <strong style={{"color": "var(--color-slate)", "display": "block"}}>GST & Maharashtra State Tax Legal Updates:</strong>
                <span style={{"fontSize": "0.9rem", "color": "var(--color-text-secondary)"}}>Dedicated coverage of GST Council revisions, VAT legacy provisions, and relevant Supreme Court verdicts.</span>
              </div>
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
          <picture className="flagship-banner__img flagship-banner__img--sti">
            <img className="img-full flagship-banner__img-sti" src="/assets/img/courses/sti-hero.png" alt="Sales Tax Inspector Coaching at Lakshya Career Academy" width="1024" height="436" decoding="async" fetchPriority="high" />
          </picture>
          <span className="flagship-banner__header-txt">
            <span className="pulse-indicator" style={{"marginRight": "6px"}} />
 State Tax Department • Finance Cadre 
          </span>
          <div className="flagship-banner__content txt-colorway-light">
            <h1 className="flagship-banner__title">
              <span data-fit-txt="">SALES TAX INSPECTOR</span>
            </h1>
          </div>
          <div className="flagship-banner__txt">
            <p className="flagship-banner__txt-col">
Economics & Public Finance
              <br />
GST, State Budgets & Planning 
            </p>
            <p className="flagship-banner__txt-col">
Mains 200 Marks Blueprint
              <br />
Direct Cadre Merit Focus 
            </p>
          </div>
        </div>
      </section>

      <section className="section-text-content pv-large bg-colorway-beige">
        <div className="section section--medium">
          <div className="content txt-center" data-animate="fade">
            <span className="txt-script" style={{"marginBottom": "0.5rem"}}>State Fiscal Administration</span>
            <p style={{"marginBottom": "2rem"}}>
              <span className="h4" style={{"color": "var(--color-slate)", "fontWeight": "500"}}>"The Sales Tax Inspector post represents the financial bedrock of Maharashtra's revenue administration, demanding authoritative grasp over economics and tax statutes." </span>
            </p>
            <p className="lead">Following qualification in the Combine Group B Preliminary Examination, candidates face the STI Mains examination. Lakshya Career Academy provides an intensive curriculum concentrating on the Economic Survey of Maharashtra, Indian and global trade dynamics, public budgeting, GST frameworks, and high-scoring language papers. </p>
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
                <h2 className="h4" style={{"color": "var(--color-slate)", "marginTop": "0.25rem", "marginBottom": "1rem"}}>STI Mains Specialist Batch</h2>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "marginBottom": "1.5rem", "lineHeight": "1.6"}}>Specialized coaching with economics subject masters, test series, and printed notes. </p>
                <div style={{"background": "var(--color-bg-light-orange)", "padding": "1.25rem", "borderRadius": "6px", "marginBottom": "1.5rem", "fontSize": "0.85rem"}}>
                  <div style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem"}}>
                    <strong>Cohort Size:</strong>
 
                    <span>30 Students (Strict)</span>
                  </div>
                  <div style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem"}}>
                    <strong>Economy Focus:</strong>
 
                    <span>Full GST & Survey</span>
                  </div>
                  <div style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem"}}>
                    <strong>Test Series:</strong>
 
                    <span>15-Day Milestone Tests</span>
                  </div>
                  <div style={{"display": "flex", "justifyContent": "space-between"}}>
                    <strong>Faculty:</strong>
 
                    <span>Atul Nikumbh & Team</span>
                  </div>
                </div>
                <div style={{"display": "flex", "flexDirection": "column", "gap": "0.75rem"}}>
                  <a href="#popover-start-your-journey" onClick={(e) => { e.preventDefault(); openEnquiry(COURSE_NAME); }} className="btn btn--regular btn--burgundy btn--full">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Enquire for Admission">Enquire for Admission</span>
                    </span>
                  </a>
                  <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Academy%2C%20I%20want%20to%20enquire%20about%20STI%20Mains." target="_blank" className="btn btn--regular btn--gold btn--full">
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
        heading="Book an STI Consultation"
        description="Meet founder directors Atul Nikumbh & Nishant Pawar at our Pandit Colony campus in Nashik for a diagnostic MPSC syllabus discussion and course roadmap."
        defaultCourse={COURSE_NAME}
        submitLabel="Request STI Strategy Call 📞"
      />

      <FinalCtaBanner defaultCourse={COURSE_NAME} />
    </MainLayout>
  );
}
