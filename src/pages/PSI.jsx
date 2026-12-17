import React from 'react';
import MainLayout from '../layouts/MainLayout';
import CourseTabsSection from '../components/sections/CourseTabsSection';
import { CourseConsultationSection } from '../components/sections/CourseConsultationSection';
import FinalCtaBanner from '../components/common/FinalCtaBanner';
import { useUI } from '../context/UIContext';

const COURSE_NAME = "PSI Mains & Physical Coaching";

export default function PSI() {
  const { openEnquiry } = useUI();

  const tabs = [
    {
      id: "tab-pane-about",
      label: "About Exam",
      content: (
      <>
        <div style={{"background": "var(--color-bg-light-orange)", "borderLeft": "4px solid var(--color-gold)", "padding": "1.5rem", "borderRadius": "8px", "marginBottom": "0"}}>
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Overview</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.35rem", "marginBottom": "0.75rem"}}>Police Sub Inspector (PSI) Selection Architecture</h2>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "marginBottom": "0.75rem", "lineHeight": "1.6"}}>The Police Sub Inspector cadre under the Maharashtra Home Department is one of the most prestigious uniforms in state service. The selection process evaluates written legal proficiency, physical endurance on the ground, and leadership temperament during the interview. </p>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "lineHeight": "1.6", "margin": "0"}}>Lakshya Career Academy's dedicated PSI coaching program provides rigorous instruction in IPC, CrPC, Bombay Police Act, and state-specific governance laws, coupled with systematic physical training protocols. </p>
        </div>
      </>
      )
    },
    {
      id: "tab-pane-scheme",
      label: "Examination Scheme",
      content: (
      <>
        <div style={{"marginBottom": "1.5rem"}}>
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Evaluation Scheme</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem", "marginBottom": "0.75rem"}}>PSI Examination Structure</h2>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "marginBottom": "1.5rem", "lineHeight": "1.6"}}>The Police Sub-Inspector (PSI) examination scheme comprises a 200-mark Mains written examination, 100-mark ground physical test, and 40-mark personality interview. </p>
          <div className="grid grid-3" style={{"gap": "1.5rem"}}>
            <div style={{"background": "#fff", "padding": "2rem", "borderRadius": "8px", "borderLeft": "4px solid var(--color-primary-burgundy)", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
              <div style={{"fontSize": "2rem", "fontWeight": "700", "color": "var(--color-primary-burgundy)", "fontFamily": "var(--font-heading)"}}>200 Marks</div>
              <strong style={{"color": "var(--color-slate)", "display": "block", "margin": "0.35rem 0"}}>Total Mains Written</strong>
              <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "margin": "0"}}>Paper 1 (100M Marathi & English) + Paper 2 (100M GS & Law Acts)</p>
            </div>
            <div style={{"background": "#fff", "padding": "2rem", "borderRadius": "8px", "borderLeft": "4px solid #22C55E", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
              <div style={{"fontSize": "2rem", "fontWeight": "700", "color": "#22C55E", "fontFamily": "var(--font-heading)"}}>100 Marks</div>
              <strong style={{"color": "var(--color-slate)", "display": "block", "margin": "0.35rem 0"}}>Ground Physical Test</strong>
              <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "margin": "0"}}>800m running, pull-ups, shot put & long jump standard drills</p>
            </div>
            <div style={{"background": "#fff", "padding": "2rem", "borderRadius": "8px", "borderLeft": "4px solid var(--color-gold)", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
              <div style={{"fontSize": "2rem", "fontWeight": "700", "color": "var(--color-gold)", "fontFamily": "var(--font-heading)"}}>40 Marks</div>
              <strong style={{"color": "var(--color-slate)", "display": "block", "margin": "0.35rem 0"}}>Interview Panel</strong>
              <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "margin": "0"}}>Board personality & departmental aptitude assessment</p>
            </div>
          </div>
        </div>
      </>
      )
    },
    {
      id: "tab-pane-syllabus",
      label: "Mains Syllabus & Acts",
      content: (
      <>
        <div style={{"background": "#fff", "padding": "2.5rem", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "marginBottom": "1.5rem", "boxShadow": "0 10px 30px rgba(0,0,0,0.03)"}}>
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Complete Curriculum</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem", "marginBottom": "1.5rem"}}>All 11 Core Subjects & Special Acts</h2>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "1rem"}}>
            <div style={{"paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)"}}>1. Current Developments:</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "display": "block", "marginTop": "0.25rem"}}>Current events in India and across the world with specialized focus on Maharashtra's law and order.</span>
            </div>
            <div style={{"paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)"}}>2. Intelligence & Reasoning Test:</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "display": "block", "marginTop": "0.25rem"}}>Analytical reasoning, rapid calculation, situational deduction, and mental aptitude.</span>
            </div>
            <div style={{"paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)"}}>3. Geography of Maharashtra:</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "display": "block", "marginTop": "0.25rem"}}>Physical boundaries, river systems, climate, district demographics, and administrative divisions.</span>
            </div>
            <div style={{"paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)"}}>4. History of Modern Maharashtra:</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "display": "block", "marginTop": "0.25rem"}}>Social reform movements, 19th and 20th century leaders, and freedom struggle milestones.</span>
            </div>
            <div style={{"paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)"}}>5. Indian Constitution:</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "display": "block", "marginTop": "0.25rem"}}>Preamble, Fundamental Rights, Directive Principles, Executive, Judiciary, and Police powers.</span>
            </div>
            <div style={{"paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)"}}>6. Right to Information Act - 2005 (RTI):</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "display": "block", "marginTop": "0.25rem"}}>Statutory provisions, public authority duties, exemptions, appeals, and penalty clauses.</span>
            </div>
            <div style={{"paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)"}}>7. Information Technology (IT) & Cyber Laws:</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "display": "block", "marginTop": "0.25rem"}}>Cyber crimes, IT Act sections, electronic evidence fundamentals, and e-governance systems.</span>
            </div>
            <div style={{"paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)"}}>8. Human Rights & Responsibilities:</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "display": "block", "marginTop": "0.25rem"}}>Protection of Human Rights Act, state commissions, custodial procedures, and ethics.</span>
            </div>
            <div style={{"paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)"}}>9. Mumbai Police Act:</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "display": "block", "marginTop": "0.25rem"}}>Police powers, maintenance of public order, departmental discipline, externment, and warrants.</span>
            </div>
            <div style={{"paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)"}}>10. Indian Penal Code (IPC):</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "display": "block", "marginTop": "0.25rem"}}>General explanations, offences affecting the human body, property, and state security.</span>
            </div>
            <div>
              <strong style={{"color": "var(--color-primary-burgundy)"}}>11. CrPC & Indian Evidence Act:</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "display": "block", "marginTop": "0.25rem"}}>FIR, investigation, arrest procedures, search & seizure, bail, and relevancy of judicial evidence.</span>
            </div>
          </div>
        </div>
      </>
      )
    },
    {
      id: "tab-pane-physical",
      label: "Physical Test & Interview",
      content: (
      <>
        <div style={{"background": "#fff", "padding": "2.5rem", "borderRadius": "8px", "borderLeft": "4px solid #22C55E", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)", "marginBottom": "1.5rem"}}>
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Ground Standards</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.35rem", "marginBottom": "1rem"}}>Ground Physical Test (100 Marks)</h2>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "lineHeight": "1.6", "marginBottom": "1.25rem"}}>Physical test parameters strictly evaluate physical fitness and endurance for field policing: </p>
          <ul style={{"color": "var(--color-slate)", "fontSize": "0.95rem", "lineHeight": "1.8", "paddingLeft": "1.25rem", "marginBottom": "1.5rem"}}>
            <li>
              <strong>800m Running:</strong>
 Timed stamina test on standardized track
            </li>
            <li>
              <strong>Pull-Ups:</strong>
 Upper body muscular endurance
            </li>
            <li>
              <strong>Shot Put (गोळाफेक):</strong>
 Strength and throwing technique
            </li>
            <li>
              <strong>Long Jump:</strong>
 Explosive lower body power and agility
            </li>
          </ul>
          <div style={{"borderTop": "1px solid var(--color-border-subtle)", "paddingTop": "1.5rem"}}>
            <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Board Assessment</span>
            <h3 className="h4" style={{"color": "var(--color-slate)", "marginTop": "0.25rem", "marginBottom": "0.75rem"}}>Interview Panel (40 Marks)</h3>
            <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "lineHeight": "1.6", "margin": "0"}}>Personal interview by the MPSC selection panel evaluating mental presence, situational judgment in crisis management, moral integrity, and departmental motivation. </p>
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
          <picture className="flagship-banner__img flagship-banner__img--psi">
            <img className="img-full flagship-banner__img-psi" src="/assets/img/courses/psi-mains-physical-hero.png" alt="PSI Mains & Physical Coaching at Lakshya Career Academy" width="1024" height="409" decoding="async" fetchPriority="high" />
          </picture>
          <span className="flagship-banner__header-txt">
            <span className="pulse-indicator" style={{"marginRight": "6px"}} />
 Police Cadre Specialization • Home Department 
          </span>
          <div className="flagship-banner__content txt-colorway-light">
            <h1 className="flagship-banner__title">
              <span data-fit-txt="">PSI MAINS & PHYSICAL</span>
            </h1>
          </div>
          <div className="flagship-banner__txt">
            <p className="flagship-banner__txt-col">
100M Ground Training
              <br />
Interview Board Preparation 
            </p>
          </div>
        </div>
      </section>

      <section className="section-text-content pv-large bg-colorway-beige">
        <div className="section section--medium">
          <div className="content txt-center" data-animate="fade">
            <span className="txt-script" style={{"marginBottom": "0.5rem"}}>The Uniform Cadre</span>
            <p style={{"marginBottom": "2rem"}}>
              <span className="h4" style={{"color": "var(--color-slate)", "fontWeight": "500"}}>"Police Sub-Inspector demands a dual mastery: sharp legal acumen in the examination hall, and peak physical discipline on the ground." </span>
            </p>
            <p className="lead">The Lakshya Career Academy has produced scores of decorated Police Sub-Inspectors serving across Maharashtra. Our specialized PSI program covers all 11 core syllabus acts line-by-line, alongside dedicated physical fitness coaching and personality interview guidance. </p>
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
                <h2 className="h4" style={{"color": "var(--color-slate)", "marginTop": "0.25rem", "marginBottom": "1rem"}}>PSI Specialist Batch</h2>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "marginBottom": "1.5rem", "lineHeight": "1.6"}}>Complete coverage of all 11 law components, language papers, and physical guidance. </p>
                <div style={{"background": "var(--color-bg-light-orange)", "padding": "1.25rem", "borderRadius": "6px", "marginBottom": "1.5rem", "fontSize": "0.85rem"}}>
                  <div style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem"}}>
                    <strong>Batch Size:</strong>
 
                    <span>Max 30 Students</span>
                  </div>
                  <div style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem"}}>
                    <strong>Law Acts:</strong>
 
                    <span>11 Full Digest Booklets</span>
                  </div>
                  <div style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem"}}>
                    <strong>Physical:</strong>
 
                    <span>Ground Drills Track</span>
                  </div>
                  <div style={{"display": "flex", "justifyContent": "space-between"}}>
                    <strong>Mentorship:</strong>
 
                    <span>By Atul Nikumbh Sir</span>
                  </div>
                </div>
                <div style={{"display": "flex", "flexDirection": "column", "gap": "0.75rem"}}>
                  <a href="#popover-start-your-journey" onClick={(e) => { e.preventDefault(); openEnquiry(COURSE_NAME); }} className="btn btn--regular btn--burgundy btn--full">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Enquire for Admission">Enquire for Admission</span>
                    </span>
                  </a>
                  <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Academy%2C%20I%20want%20to%20enquire%20about%20PSI%20Mains." target="_blank" className="btn btn--regular btn--gold btn--full">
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
        heading="Book a PSI Mains Consultation"
        description="Meet founder directors Atul Nikumbh & Nishant Pawar at our Pandit Colony campus in Nashik for a diagnostic MPSC syllabus discussion and course roadmap."
        defaultCourse={COURSE_NAME}
        submitLabel="Request PSI Strategy Call 📞"
      />

      <FinalCtaBanner defaultCourse={COURSE_NAME} />
    </MainLayout>
  );
}
