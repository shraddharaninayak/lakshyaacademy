import React from 'react';
import MainLayout from '../layouts/MainLayout';
import CourseTabsSection from '../components/sections/CourseTabsSection';
import { CourseConsultationSection } from '../components/sections/CourseConsultationSection';
import FinalCtaBanner from '../components/common/FinalCtaBanner';
import { useUI } from '../context/UIContext';

const COURSE_NAME = "MPSC Combine Group B (PSI / STI / ASO)";

export default function Combine() {
  const { openEnquiry } = useUI();

  const tabs = [
    {
      id: "tab-pane-about",
      label: "About Exam",
      content: (
      <>
        <div style={{"background": "var(--color-bg-light-orange)", "borderLeft": "4px solid var(--color-gold)", "padding": "1.5rem", "borderRadius": "8px", "marginBottom": "2rem"}}>
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Overview</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.35rem", "marginBottom": "0.75rem"}}>MPSC Combine Group B & Group C Examination</h2>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "marginBottom": "0.75rem", "lineHeight": "1.6"}}>The Maharashtra Public Service Commission conducts the Non-Gazetted Subordinate Services Joint Examination for candidates aspiring to join executive government cadre positions including Police Sub Inspector (PSI), State Tax Inspector (STI), Assistant Section Officer (ASO), and vital Group C clerical and technical cadres. </p>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "lineHeight": "1.6", "margin": "0"}}>The examination incorporates a combined Preliminary examination followed by targeted post-specific Main examinations and departmental physical/interview rounds where applicable. </p>
        </div>
        <div className="grid grid-2" style={{"gap": "1.5rem"}}>
          <div style={{"background": "#fff", "padding": "1.75rem", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
            <strong style={{"color": "var(--color-primary-burgundy)", "fontSize": "1.1rem", "display": "block", "marginBottom": "0.5rem"}}>Common Prelims Gateway</strong>
            <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "margin": "0"}}>Single screening test of 100 objective questions covering General Studies and Mental Ability.</p>
          </div>
          <div style={{"background": "#fff", "padding": "1.75rem", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
            <strong style={{"color": "var(--color-primary-burgundy)", "fontSize": "1.1rem", "display": "block", "marginBottom": "0.5rem"}}>Integrated Mentorship</strong>
            <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "margin": "0"}}>Focused coaching for Maharashtra Acts, descriptive and objective language papers, and test series.</p>
          </div>
        </div>
      </>
      )
    },
    {
      id: "tab-pane-eligibility",
      label: "Eligibility",
      content: (
      <>
        <div style={{"background": "#fff", "padding": "2.5rem", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.03)"}}>
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Requirements</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem", "marginBottom": "1.5rem"}}>Age Criteria & Eligibility</h2>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "1rem"}}>
            <div style={{"display": "flex", "justifyContent": "space-between", "paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-slate)"}}>Age Limit (Open Group):</strong>
              <span>18 to 38 Years</span>
            </div>
            <div style={{"display": "flex", "justifyContent": "space-between", "paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-slate)"}}>Age Limit (Reserved Group):</strong>
              <span>18 to 43 Years</span>
            </div>
            <div style={{"display": "flex", "justifyContent": "space-between", "paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-slate)"}}>Educational Qualification:</strong>
              <span style={{"textAlign": "right", "maxWidth": "60%"}}>Graduation degree in any discipline from a recognized University</span>
            </div>
            <div style={{"display": "flex", "justifyContent": "space-between"}}>
              <strong style={{"color": "var(--color-slate)"}}>Language Requirement:</strong>
              <span>Proficiency in Marathi language is compulsory</span>
            </div>
          </div>
        </div>
      </>
      )
    },
    {
      id: "tab-pane-prelims",
      label: "Preliminary Exam",
      content: (
      <>
        <div style={{"background": "#fff", "padding": "2rem", "borderRadius": "8px", "borderLeft": "4px solid var(--color-primary-burgundy)", "marginBottom": "2rem", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
          <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "0.75rem", "flexWrap": "wrap", "gap": "0.5rem"}}>
            <h3 className="h4" style={{"color": "var(--color-slate)", "margin": "0"}}>A. Preliminary Examination</h3>
            <span style={{"background": "var(--color-primary-burgundy)", "color": "#fff", "fontSize": "0.8rem", "fontWeight": "700", "padding": "0.25rem 0.75rem", "borderRadius": "4px"}}>100 Marks Total</span>
          </div>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "marginBottom": "1.25rem"}}>Common objective multiple choice screening examination for all Group B and Group C posts. </p>
          <div style={{"background": "var(--color-bg-light-orange)", "padding": "1.25rem", "borderRadius": "6px", "border": "1px solid rgba(0,0,0,0.03)"}}>
            <strong style={{"color": "var(--color-slate)", "display": "block", "fontSize": "1rem", "marginBottom": "0.35rem"}}>General Studies</strong>
            <div style={{"fontSize": "0.9rem", "color": "var(--color-text-secondary)", "display": "flex", "flexWrap": "wrap", "gap": "1.5rem"}}>
              <span>
Total Questions: 
                <strong style={{"color": "var(--color-slate)"}}>100</strong>
              </span>
              <span>
Total Marks: 
                <strong style={{"color": "var(--color-slate)"}}>100</strong>
              </span>
            </div>
          </div>
        </div>
        <div>
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Curriculum Modules</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem", "marginBottom": "1.5rem"}}>Common Preliminary Exam Syllabus</h2>
          <div className="grid grid-2" style={{"gap": "1.5rem"}}>
            <div style={{"background": "#fff", "padding": "2rem", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
              <h3 className="h5" style={{"color": "var(--color-primary-burgundy)", "marginBottom": "1rem"}}>General Studies (GS)</h3>
              <ul style={{"fontSize": "0.9rem", "lineHeight": "1.8", "color": "var(--color-text-secondary)", "paddingLeft": "1.25rem", "margin": "0"}}>
                <li>Current Affairs (National & Maharashtra)</li>
                <li>Modern Indian History & National Movement</li>
                <li>Geography of Maharashtra & India</li>
                <li>Indian Polity, Constitution & Panchayati Raj</li>
                <li>Economic & Social Development</li>
                <li>General Science (Physics, Chemistry, Zoology, Botany)</li>
                <li>Environmental Ecology & Biodiversity</li>
              </ul>
            </div>
            <div style={{"background": "#fff", "padding": "2rem", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
              <h3 className="h5" style={{"color": "var(--color-slate)", "marginBottom": "1rem"}}>CSAT & Aptitude</h3>
              <ul style={{"fontSize": "0.9rem", "lineHeight": "1.8", "color": "var(--color-text-secondary)", "paddingLeft": "1.25rem", "margin": "0"}}>
                <li>Logical Reasoning & Analytical Ability</li>
                <li>Arithmetic & Quantitative Aptitude</li>
                <li>Reading Comprehension (Marathi & English)</li>
                <li>Data Interpretation & Tables</li>
                <li>Mental Ability & Pattern Identification</li>
                <li>Decision Making & Situational Problem Solving</li>
                <li>Speed Calculation Drills & Shortcuts</li>
              </ul>
            </div>
          </div>
        </div>
      </>
      )
    },
    {
      id: "tab-pane-mains",
      label: "Main Exam",
      content: (
      <>
        <div style={{"background": "#fff", "padding": "2.5rem", "borderRadius": "8px", "borderLeft": "4px solid var(--color-gold)", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
          <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "0.75rem", "flexWrap": "wrap", "gap": "0.5rem"}}>
            <div>
              <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Stage B</span>
              <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.35rem", "marginBottom": "0"}}>Main Examination</h2>
            </div>
            <span style={{"background": "var(--color-gold)", "color": "var(--color-slate)", "fontSize": "0.85rem", "fontWeight": "700", "padding": "0.3rem 0.85rem", "borderRadius": "4px"}}>400 Marks Total</span>
          </div>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "marginBottom": "1.5rem", "lineHeight": "1.6"}}>Detailed two-paper objective examination to assess language proficiency, aptitude, and post-specific duties. </p>
          <div className="grid grid-2" style={{"gap": "1.25rem"}}>
            <div style={{"background": "var(--color-bg-light-orange)", "padding": "1.5rem", "borderRadius": "6px", "border": "1px solid rgba(0,0,0,0.03)"}}>
              <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "0.5rem"}}>
                <strong style={{"color": "var(--color-primary-burgundy)", "fontSize": "1rem"}}>Paper 1</strong>
                <span style={{"fontSize": "0.8rem", "fontWeight": "700", "color": "var(--color-primary-burgundy)", "background": "rgba(139, 21, 56, 0.08)", "padding": "0.15rem 0.5rem", "borderRadius": "3px"}}>200 Marks</span>
              </div>
              <p style={{"fontSize": "0.95rem", "color": "var(--color-slate)", "fontWeight": "600", "marginBottom": "0.75rem", "lineHeight": "1.4"}}>Marathi, English and General Knowledge </p>
              <div style={{"fontSize": "0.88rem", "color": "var(--color-text-secondary)", "display": "flex", "flexWrap": "wrap", "gap": "1rem"}}>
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
            <div style={{"background": "var(--color-bg-light-orange)", "padding": "1.5rem", "borderRadius": "6px", "border": "1px solid rgba(0,0,0,0.03)"}}>
              <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "0.5rem"}}>
                <strong style={{"color": "var(--color-primary-burgundy)", "fontSize": "1rem"}}>Paper 2</strong>
                <span style={{"fontSize": "0.8rem", "fontWeight": "700", "color": "var(--color-primary-burgundy)", "background": "rgba(139, 21, 56, 0.08)", "padding": "0.15rem 0.5rem", "borderRadius": "3px"}}>200 Marks</span>
              </div>
              <p style={{"fontSize": "0.95rem", "color": "var(--color-slate)", "fontWeight": "600", "marginBottom": "0.75rem", "lineHeight": "1.4"}}>General Aptitude, language skills and knowledge required for the responsibilities of the post </p>
              <div style={{"fontSize": "0.88rem", "color": "var(--color-text-secondary)", "display": "flex", "flexWrap": "wrap", "gap": "1rem"}}>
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
      id: "tab-pane-interview",
      label: "Interview",
      content: (
      <>
        <div style={{"background": "#fff", "padding": "2.5rem", "borderRadius": "8px", "borderLeft": "4px solid var(--color-slate)", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
          <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "1rem", "flexWrap": "wrap", "gap": "0.5rem"}}>
            <div>
              <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Stage C</span>
              <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.35rem", "marginBottom": "0"}}>Interview & Physical Test</h2>
            </div>
            <span style={{"background": "var(--color-slate)", "color": "#fff", "fontSize": "0.85rem", "fontWeight": "700", "padding": "0.3rem 0.85rem", "borderRadius": "4px"}}>Post-Specific Stage</span>
          </div>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "lineHeight": "1.6", "marginBottom": "1.5rem"}}>Applicable to Police Sub Inspector (PSI) candidates as indicated in the brochure. Comprises standardized physical fitness ground performance tests followed by a formal interview board. </p>
          <div style={{"background": "var(--color-bg-light-orange)", "borderLeft": "4px solid var(--color-gold)", "padding": "1.25rem", "borderRadius": "4px", "fontSize": "0.88rem", "color": "var(--color-text-muted)", "lineHeight": "1.6"}}>
            <strong>📌 Note:</strong>
 The interview requirement and physical test parameters must be verified against the latest official notification for the relevant post. 
          </div>
        </div>
      </>
      )
    },
    {
      id: "tab-pane-posts",
      label: "Posts Offered",
      content: (
      <>
        <div id="posts-offered">
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Cadre Spectrum</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem", "marginBottom": "0.75rem"}}>Posts Offered in Group B & Group C</h2>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "lineHeight": "1.6", "marginBottom": "1.5rem"}}>MPSC Subordinate Services (Combine) examination provides opportunities for candidates to secure prestigious Group B and Group C positions in Maharashtra state administration. </p>
          <div className="grid grid-2" style={{"gap": "1.5rem", "marginBottom": "1.5rem"}}>
            <div style={{"background": "#fff", "padding": "2rem", "borderRadius": "8px", "borderTop": "4px solid var(--color-primary-burgundy)", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
              <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "1.25rem", "borderBottom": "1px solid var(--color-border-subtle)", "paddingBottom": "0.75rem"}}>
                <h3 className="h4" style={{"color": "var(--color-primary-burgundy)", "margin": "0"}}>GROUP B</h3>
                <span style={{"background": "var(--color-primary-burgundy)", "color": "#fff", "fontSize": "0.75rem", "fontWeight": "700", "padding": "0.25rem 0.6rem", "borderRadius": "4px"}}>Non-Gazetted</span>
              </div>
              <ul style={{"fontSize": "0.9rem", "lineHeight": "1.8", "color": "var(--color-text-secondary)", "paddingLeft": "1.2rem", "margin": "0"}}>
                <li>
                  <strong>PSI:</strong>
 Police Sub Inspector
                </li>
                <li>
                  <strong>STI:</strong>
 State Tax Inspector
                </li>
                <li>
                  <strong>ASO:</strong>
 Assistant Section Officer
                </li>
                <li>Sub-Registrar</li>
                <li>Inspector of Stamps, Group B</li>
                <li>Senior Clerk or Supervisor</li>
              </ul>
            </div>
            <div style={{"background": "#fff", "padding": "2rem", "borderRadius": "8px", "borderTop": "4px solid var(--color-gold)", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
              <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "1.25rem", "borderBottom": "1px solid var(--color-border-subtle)", "paddingBottom": "0.75rem"}}>
                <h3 className="h4" style={{"color": "var(--color-slate)", "margin": "0"}}>GROUP C</h3>
                <span style={{"background": "var(--color-gold)", "color": "var(--color-slate)", "fontSize": "0.75rem", "fontWeight": "700", "padding": "0.25rem 0.6rem", "borderRadius": "4px"}}>Technical & Clerical</span>
              </div>
              <ul style={{"fontSize": "0.9rem", "lineHeight": "1.8", "color": "var(--color-text-secondary)", "paddingLeft": "1.2rem", "margin": "0"}}>
                <li>Tax Assistant</li>
                <li>Clerk-Typist (Marathi and English)</li>
                <li>Technical Assistant</li>
                <li>Excise Sub-Inspector</li>
                <li>Industry Inspector</li>
              </ul>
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
          <picture className="flagship-banner__img flagship-banner__img--combine">
            <img className="img-full flagship-banner__img-combine" src="/assets/img/courses/combine-group-b-hero.jpg" alt="MPSC Combine Group B and C Test Series and Preparation at Lakshya Academy Nashik" width="1024" height="576" decoding="async" fetchPriority="high" />
          </picture>
          <span className="flagship-banner__header-txt">
            <span className="pulse-indicator" style={{"marginRight": "6px"}} />
 Joint Subordinate Services • PSI • STI • ASO 
          </span>
          <div className="flagship-banner__content txt-colorway-light">
            <h1 className="flagship-banner__title">
              <span data-fit-txt="">COMBINE GROUP B & C</span>
            </h1>
          </div>
          <div className="flagship-banner__txt">
            <p className="flagship-banner__txt-col">
Unified Common Prelims (100M)
              <br />
Specialized Mains Blueprint 
            </p>
            <p className="flagship-banner__txt-col">
Police • Finance • Secretariat
              <br />
Batch Capped at 30 Aspirants 
            </p>
          </div>
        </div>
      </section>

      <section className="section-text-content pv-large bg-colorway-beige">
        <div className="section section--medium">
          <div className="content txt-center" data-animate="fade">
            <span className="txt-script" style={{"marginBottom": "0.5rem"}}>Joint Administrative Scheme</span>
            <p style={{"marginBottom": "2rem"}}>
              <span className="h4" style={{"color": "var(--color-slate)", "fontWeight": "500"}}>"The MPSC Combine Group B is Maharashtra's most competitive unified examination, gateway to 3 distinct cadres: Police Sub-Inspector, Sales Tax Inspector, and Assistant Section Officer." </span>
            </p>
            <p className="lead">The Lakshya Career Academy runs an intensive pre-cum-mains training program structured to maximize accuracy in the high-speed 100-mark preliminary examination, while concurrently developing the in-depth subject mastery required for the 200-mark post-specific mains examination. </p>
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
                <h2 className="h4" style={{"color": "var(--color-slate)", "marginTop": "0.25rem", "marginBottom": "1rem"}}>Combine Group B Batch</h2>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "marginBottom": "1.5rem", "lineHeight": "1.6"}}>Comprehensive Pre-cum-Mains coaching with separate batches for PSI, STI, and ASO Mains. </p>
                <div style={{"background": "var(--color-bg-light-orange)", "padding": "1.25rem", "borderRadius": "6px", "marginBottom": "1.5rem", "fontSize": "0.85rem"}}>
                  <div style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem"}}>
                    <strong>Cohort:</strong>
 
                    <span>30 Students (Strict)</span>
                  </div>
                  <div style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem"}}>
                    <strong>Coverage:</strong>
 
                    <span>Prelims + Mains Included</span>
                  </div>
                  <div style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem"}}>
                    <strong>Test Series:</strong>
 
                    <span>15-Day Milestone Tests</span>
                  </div>
                  <div style={{"display": "flex", "justifyContent": "space-between"}}>
                    <strong>Guidance:</strong>
 
                    <span>By Atul Nikumbh Sir</span>
                  </div>
                </div>
                <div style={{"display": "flex", "flexDirection": "column", "gap": "0.75rem"}}>
                  <a href="#popover-start-your-journey" onClick={(e) => { e.preventDefault(); openEnquiry(COURSE_NAME); }} className="btn btn--regular btn--burgundy btn--full">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Enquire for Admission">Enquire for Admission</span>
                    </span>
                  </a>
                  <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Academy%2C%20I%20want%20to%20enquire%20about%20Combine%20Group%20B." target="_blank" className="btn btn--regular btn--gold btn--full">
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
        heading="Book a Combine Group B Consultation"
        description="Meet founder directors Atul Nikumbh & Nishant Pawar at our Pandit Colony campus in Nashik for a diagnostic MPSC syllabus discussion and course roadmap."
        defaultCourse={COURSE_NAME}
        submitLabel="Request Strategy Call 📞"
      />

      <FinalCtaBanner defaultCourse={COURSE_NAME} />
    </MainLayout>
  );
}
