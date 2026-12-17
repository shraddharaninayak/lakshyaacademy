import React from 'react';
import MainLayout from '../layouts/MainLayout';
import CourseTabsSection from '../components/sections/CourseTabsSection';
import { CourseConsultationSection } from '../components/sections/CourseConsultationSection';
import FinalCtaBanner from '../components/common/FinalCtaBanner';
import { useUI } from '../context/UIContext';

const COURSE_NAME = "Rajyaseva Examination (MPSC State Services)";

export default function Rajyaseva() {
  const { openEnquiry } = useUI();

  const tabs = [
    {
      id: "tab-pane-about",
      label: "About Exam",
      content: (
      <>
        <div style={{"background": "var(--color-bg-light-orange)", "borderLeft": "4px solid var(--color-gold)", "padding": "1.5rem", "borderRadius": "8px", "marginBottom": "2rem"}}>
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Overview</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.35rem", "marginBottom": "0.75rem"}}>Structure of the Rajyaseva Examination</h2>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "marginBottom": "0.75rem", "lineHeight": "1.6"}}>MPSC Rajyaseva (Maharashtra State Services Examination) is conducted to recruit top-tier administrative officers across Maharashtra. The examination consists of three progressive stages: </p>
          <ol style={{"color": "var(--color-slate)", "fontWeight": "600", "fontSize": "0.95rem", "paddingLeft": "1.25rem", "margin": "0", "lineHeight": "1.8"}}>
            <li>Preliminary Examination (Screening Objective Test)</li>
            <li>Main Examination (Comprehensive Merit Written Evaluation)</li>
            <li>Interview / Personality Test (State Administrative Suitability)</li>
          </ol>
        </div>
        <div>
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Pedagogy & Mentorship</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem", "marginBottom": "1.5rem"}}>How Lakshya Secures Class I Rank Roster</h2>
          <div className="grid grid-2" style={{"gap": "1.5rem"}}>
            <div style={{"background": "#fff", "padding": "1.75rem", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)", "fontSize": "1.1rem", "display": "block", "marginBottom": "0.5rem"}}>Batch Size Capped at 30</strong>
              <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "margin": "0"}}>Individual evaluation of descriptive answer copies with direct line-by-line feedback from Atul Nikumbh sir.</p>
            </div>
            <div style={{"background": "#fff", "padding": "1.75rem", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)", "fontSize": "1.1rem", "display": "block", "marginBottom": "0.5rem"}}>15-Day Milestone Tracking</strong>
              <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "margin": "0"}}>Bi-weekly diagnostic test cycles and 1-on-1 counseling to eliminate conceptual weaknesses promptly.</p>
            </div>
            <div style={{"background": "#fff", "padding": "1.75rem", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)", "fontSize": "1.1rem", "display": "block", "marginBottom": "0.5rem"}}>Comprehensive Notes</strong>
              <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "margin": "0"}}>Curated 20-25 page chapter digests covering all 4 GS papers and state-specific governance policies.</p>
            </div>
            <div style={{"background": "#fff", "padding": "1.75rem", "borderRadius": "8px", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)", "fontSize": "1.1rem", "display": "block", "marginBottom": "0.5rem"}}>Officer Mock Panels</strong>
              <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "margin": "0"}}>Mock interview panels conducted with senior civil servants and video-recorded body language analysis.</p>
            </div>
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
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Candidate Eligibility</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem", "marginBottom": "1.5rem"}}>Age & Educational Criteria</h2>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "1rem"}}>
            <div style={{"display": "flex", "justifyContent": "space-between", "paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-slate)"}}>Age Limit (Open Category):</strong>
              <span>19 to 38 Years</span>
            </div>
            <div style={{"display": "flex", "justifyContent": "space-between", "paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-slate)"}}>Age Limit (Reserved Category):</strong>
              <span>19 to 43 Years</span>
            </div>
            <div style={{"display": "flex", "justifyContent": "space-between", "paddingBottom": "0.75rem", "borderBottom": "1px solid var(--color-border-subtle)"}}>
              <strong style={{"color": "var(--color-slate)"}}>Educational Qualification:</strong>
              <span style={{"textAlign": "right", "maxWidth": "60%"}}>Graduation in any discipline from a recognized University (Final year students eligible)</span>
            </div>
            <div style={{"display": "flex", "justifyContent": "space-between"}}>
              <strong style={{"color": "var(--color-slate)"}}>Language Proficiency:</strong>
              <span>Fluent Marathi & English</span>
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
        <div style={{"background": "#fff", "padding": "2.5rem", "borderRadius": "8px", "borderLeft": "4px solid var(--color-primary-burgundy)", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
          <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "1.25rem", "flexWrap": "wrap", "gap": "0.5rem"}}>
            <div>
              <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Stage 1</span>
              <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.35rem", "marginBottom": "0"}}>1. Preliminary Examination</h2>
            </div>
            <span style={{"background": "var(--color-primary-burgundy)", "color": "#fff", "fontSize": "0.85rem", "fontWeight": "700", "padding": "0.3rem 0.85rem", "borderRadius": "4px"}}>400 Marks Total</span>
          </div>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "marginBottom": "1.5rem", "lineHeight": "1.6"}}>Objective Multiple Choice format. Serves as the screening gateway for qualifying into the Mains examination. </p>
          <div className="grid grid-2" style={{"gap": "1.25rem"}}>
            <div style={{"background": "var(--color-bg-light-orange)", "padding": "1.5rem", "borderRadius": "6px", "border": "1px solid rgba(0,0,0,0.03)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)", "display": "block", "fontSize": "1rem", "marginBottom": "0.5rem"}}>Paper 1: General Studies</strong>
              <ul style={{"fontSize": "0.9rem", "color": "var(--color-text-secondary)", "paddingLeft": "1.2rem", "margin": "0", "lineHeight": "1.6"}}>
                <li>
Total Marks: 
                  <strong>200</strong>
                </li>
              </ul>
            </div>
            <div style={{"background": "var(--color-bg-light-orange)", "padding": "1.5rem", "borderRadius": "6px", "border": "1px solid rgba(0,0,0,0.03)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)", "display": "block", "fontSize": "1rem", "marginBottom": "0.5rem"}}>Paper 2: CSAT</strong>
              <ul style={{"fontSize": "0.9rem", "color": "var(--color-text-secondary)", "paddingLeft": "1.2rem", "margin": "0", "lineHeight": "1.6"}}>
                <li>
Total Marks: 
                  <strong>200</strong>
                </li>
                <li>
Minimum qualifying marks: 
                  <strong>80</strong>
, as shown in the image.
                </li>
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
          <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "1.25rem", "flexWrap": "wrap", "gap": "0.5rem"}}>
            <div>
              <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Stage 2</span>
              <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.35rem", "marginBottom": "0"}}>2. Main Examination</h2>
            </div>
            <span style={{"background": "var(--color-gold)", "color": "var(--color-slate)", "fontSize": "0.85rem", "fontWeight": "700", "padding": "0.3rem 0.85rem", "borderRadius": "4px"}}>1,250 Merit Marks (Revised Pattern)</span>
          </div>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "marginBottom": "1.25rem", "lineHeight": "1.6"}}>
Comprehensive written descriptive examination comprising 
            <strong>7 compulsory papers</strong>
 (2 Qualifying language papers + 5 Merit-determining papers). 
            <em>Note: Optional subjects have been completely removed starting from the 2027 examination cycle.</em>
          </p>
          <div className="grid grid-3" style={{"gap": "1.25rem", "marginBottom": "1.5rem"}}>
            <div style={{"background": "var(--color-bg-light-orange)", "padding": "1.5rem", "borderRadius": "6px", "border": "1px solid rgba(0,0,0,0.03)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)", "display": "block", "fontSize": "1rem", "marginBottom": "0.5rem"}}>A. Qualifying Language Papers</strong>
              <ul style={{"fontSize": "0.9rem", "color": "var(--color-text-secondary)", "paddingLeft": "1.2rem", "margin": "0 0 0.5rem 0", "lineHeight": "1.6"}}>
                <li>Paper 1: Marathi (300 Marks — Min 25%)</li>
                <li>Paper 2: English (300 Marks — Min 25%)</li>
              </ul>
              <div style={{"fontSize": "0.85rem", "color": "var(--color-slate)", "fontWeight": "600"}}>2 Papers (Qualifying — Not added to merit)</div>
            </div>
            <div style={{"background": "var(--color-bg-light-orange)", "padding": "1.5rem", "borderRadius": "6px", "border": "1px solid rgba(0,0,0,0.03)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)", "display": "block", "fontSize": "1rem", "marginBottom": "0.5rem"}}>B. Essay Paper</strong>
              <ul style={{"fontSize": "0.9rem", "color": "var(--color-text-secondary)", "paddingLeft": "1.2rem", "margin": "0 0 0.5rem 0", "lineHeight": "1.6"}}>
                <li>Paper 3: Essay Writing</li>
                <li>Medium: Marathi or English</li>
              </ul>
              <div style={{"fontSize": "0.85rem", "color": "var(--color-slate)", "fontWeight": "600"}}>Total: 250 Merit Marks</div>
            </div>
            <div style={{"background": "var(--color-bg-light-orange)", "padding": "1.5rem", "borderRadius": "6px", "border": "1px solid rgba(0,0,0,0.03)"}}>
              <strong style={{"color": "var(--color-primary-burgundy)", "display": "block", "fontSize": "1rem", "marginBottom": "0.5rem"}}>C. General Studies (4 Papers)</strong>
              <ul style={{"fontSize": "0.9rem", "color": "var(--color-text-secondary)", "paddingLeft": "1.2rem", "margin": "0 0 0.5rem 0", "lineHeight": "1.6"}}>
                <li>Paper 4: GS I (History, Society, Geo)</li>
                <li>Paper 5: GS II (Polity, Governance, IR)</li>
                <li>Paper 6: GS III (Economy, Tech, Envt)</li>
                <li>Paper 7: GS IV (Ethics & Aptitude)</li>
              </ul>
              <div style={{"fontSize": "0.85rem", "color": "var(--color-slate)", "fontWeight": "600"}}>Total: 4 × 250 = 1,000 Merit Marks</div>
            </div>
          </div>
          <div style={{"background": "#FAF6F0", "border": "1px solid var(--color-border-subtle)", "borderRadius": "6px", "padding": "1rem 1.25rem", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "flexWrap": "wrap", "gap": "0.75rem"}}>
            <div>
              <strong style={{"color": "var(--color-slate)", "fontSize": "0.95rem"}}>Mains Written Merit Total:</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "marginLeft": "0.35rem"}}>Essay (250) + GS I to IV (1,000)</span>
            </div>
            <span style={{"fontSize": "1.05rem", "fontWeight": "800", "color": "var(--color-primary-burgundy)"}}>1,250 Marks</span>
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
        <div style={{"background": "#fff", "padding": "2.5rem", "borderRadius": "8px", "borderLeft": "4px solid var(--color-slate)", "border": "1px solid var(--color-border-subtle)", "marginBottom": "1.5rem", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
          <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "1rem", "flexWrap": "wrap", "gap": "0.5rem"}}>
            <div>
              <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Stage 3</span>
              <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.35rem", "marginBottom": "0"}}>3. Interview / Personality Test</h2>
            </div>
            <span style={{"background": "var(--color-slate)", "color": "#fff", "fontSize": "0.85rem", "fontWeight": "700", "padding": "0.3rem 0.85rem", "borderRadius": "4px"}}>175 Marks Total</span>
          </div>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "lineHeight": "1.6", "marginBottom": "1.25rem"}}>The Personality Test evaluates candidate's administrative suitability, leadership qualities, critical thinking, moral integrity, decision-making ability, and grasp over Maharashtra governance. </p>
          <div style={{"background": "var(--color-bg-light-orange)", "borderRadius": "6px", "padding": "1.25rem", "marginBottom": "1.5rem", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "flexWrap": "wrap", "gap": "0.75rem"}}>
            <div>
              <strong style={{"color": "var(--color-slate)", "fontSize": "0.95rem"}}>Total Interview Marks:</strong>
              <span style={{"color": "var(--color-text-secondary)", "fontSize": "0.9rem", "marginLeft": "0.35rem"}}>Conducted by MPSC Board</span>
            </div>
            <span style={{"fontSize": "1.05rem", "fontWeight": "800", "color": "var(--color-slate)"}}>175 Marks</span>
          </div>
          <div style={{"background": "#FAF6F0", "borderTop": "3px solid var(--color-primary-burgundy)", "borderRadius": "6px", "padding": "1.25rem", "marginBottom": "1.5rem"}}>
            <strong style={{"color": "var(--color-primary-burgundy)", "fontSize": "1rem", "display": "block", "marginBottom": "0.5rem"}}>Revised Final Merit Calculation (From 2027 Cycle)</strong>
            <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(180px, 1fr))", "gap": "1rem", "marginTop": "0.75rem", "fontSize": "0.9rem"}}>
              <div>
                <span style={{"color": "var(--color-text-muted)", "display": "block", "fontSize": "0.8rem"}}>Stage 2: Mains Exam</span>
                <strong style={{"color": "var(--color-slate)", "fontSize": "1.1rem"}}>1,250 Marks</strong>
              </div>
              <div>
                <span style={{"color": "var(--color-text-muted)", "display": "block", "fontSize": "0.8rem"}}>Stage 3: Interview</span>
                <strong style={{"color": "var(--color-slate)", "fontSize": "1.1rem"}}>175 Marks</strong>
              </div>
              <div>
                <span style={{"color": "var(--color-text-muted)", "display": "block", "fontSize": "0.8rem"}}>Final Selection Merit</span>
                <strong style={{"color": "var(--color-primary-burgundy)", "fontSize": "1.1rem"}}>1,425 Marks</strong>
              </div>
            </div>
          </div>
          <div style={{"background": "#fff", "borderLeft": "4px solid var(--color-gold)", "padding": "1.25rem", "borderRadius": "4px", "fontSize": "0.88rem", "color": "var(--color-text-muted)", "lineHeight": "1.6", "border": "1px solid var(--color-border-subtle)"}}>
            <strong>Official 2027 Pattern Notice:</strong>
 Reflects the revised MPSC State Services Examination scheme applicable from the 2027 cycle onwards. Optional subjects have been removed and interview marks recalibrated to 175 marks, establishing a standardized 1,425-mark final merit evaluation. 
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
        <div id="posts-offered" style={{"marginBottom": "1rem"}}>
          <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Cadre Spectrum</span>
          <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem", "marginBottom": "0.75rem"}}>Posts Offered in Rajyaseva</h2>
          <p style={{"color": "var(--color-text-secondary)", "fontSize": "0.95rem", "lineHeight": "1.6", "marginBottom": "1.5rem"}}>MPSC Rajyaseva provides opportunities for candidates to secure various Class 1 (Group A) and Class 2 (Group B) government positions in Maharashtra. </p>
          <div className="grid grid-2" style={{"gap": "1.5rem", "marginBottom": "1.5rem"}}>
            <div style={{"background": "#fff", "padding": "2rem", "borderRadius": "8px", "borderTop": "4px solid var(--color-primary-burgundy)", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
              <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "1.25rem", "borderBottom": "1px solid var(--color-border-subtle)", "paddingBottom": "0.75rem"}}>
                <h3 className="h4" style={{"color": "var(--color-primary-burgundy)", "margin": "0"}}>Group A Posts</h3>
                <span style={{"background": "var(--color-primary-burgundy)", "color": "#fff", "fontSize": "0.75rem", "fontWeight": "700", "padding": "0.25rem 0.6rem", "borderRadius": "4px"}}>Class 1</span>
              </div>
              <ol style={{"listStyle": "none", "margin": "0", "padding": "0", "display": "flex", "flexDirection": "column", "gap": "0.55rem", "fontSize": "0.9rem", "color": "var(--color-text-secondary)"}}>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-primary-burgundy)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>1.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Deputy Collector (DCA)</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-primary-burgundy)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>2.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Deputy Superintendent of Police / Assistant Commissioner of Police (ACP)</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-primary-burgundy)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>3.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Assistant Commissioner of Sales Tax (ASC)</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-primary-burgundy)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>4.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Registrar, Co-operative Societies</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-primary-burgundy)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>5.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Deputy Chief Executive Officer (DCE)</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-primary-burgundy)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>6.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Assistant Director, Maharashtra Finance and Accounts Service (MFA)</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-primary-burgundy)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>7.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Chief Officer, Municipal Corporation / Municipal Parishad (COA)</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-primary-burgundy)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>8.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Superintendent of State Excise (SSE)</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-primary-burgundy)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>9.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Education Officer, Maharashtra Education Service, Administration Branch (EOOB)</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-primary-burgundy)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>10.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Tahsildar (TAH)</span>
                </li>
              </ol>
            </div>
            <div style={{"background": "#fff", "padding": "2rem", "borderRadius": "8px", "borderTop": "4px solid var(--color-gold)", "border": "1px solid var(--color-border-subtle)", "boxShadow": "0 10px 30px rgba(0,0,0,0.02)"}}>
              <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "1.25rem", "borderBottom": "1px solid var(--color-border-subtle)", "paddingBottom": "0.75rem"}}>
                <h3 className="h4" style={{"color": "var(--color-slate)", "margin": "0"}}>Group B Posts</h3>
                <span style={{"background": "var(--color-gold)", "color": "var(--color-slate)", "fontSize": "0.75rem", "fontWeight": "700", "padding": "0.25rem 0.6rem", "borderRadius": "4px"}}>Class 2</span>
              </div>
              <ol style={{"listStyle": "none", "margin": "0", "padding": "0", "display": "flex", "flexDirection": "column", "gap": "0.55rem", "fontSize": "0.9rem", "color": "var(--color-text-secondary)"}}>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-slate)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>1.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Deputy Education Officer, Maharashtra Education Service, Administration Branch (DEB)</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-slate)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>2.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Assistant Regional Transport Officer</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-slate)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>3.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Accounting Officer, Maharashtra Finance and Accounts Service</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-slate)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>4.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Section Officer (SOB)</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-slate)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>5.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Block Development Officer (BDO)</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-slate)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>6.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Assistant Block Development Officer (ABDO)</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-slate)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>7.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Chief Officer, Municipal Corporation / Municipal Parishad</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-slate)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>8.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Assistant Registrar, Co-operative Societies (ARB)</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-slate)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>9.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Deputy Superintendent, Land Records (DSL)</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-slate)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>10.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Deputy Superintendent, State Excise (DSE)</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-slate)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>11.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Assistant Commissioner, State Excise (ASE)</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-slate)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>12.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Naib Tahsildar (NTB)</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-slate)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>13.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Assistant Director, Skill Development, Employment and Entrepreneurship, Group A</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-slate)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>14.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Skill Development, Employment and Entrepreneurship Guiding Officer, Group B</span>
                </li>
                <li style={{"display": "flex", "alignItems": "flex-start", "gap": "0.6rem"}}>
                  <span style={{"fontWeight": "600", "color": "var(--color-slate)", "minWidth": "1.5rem", "textAlign": "right", "flexShrink": "0", "lineHeight": "1.6"}}>15.</span>
                  <span style={{"flex": "1", "lineHeight": "1.6"}}>Industry Officer, Technical, Group B</span>
                </li>
              </ol>
            </div>
          </div>
          <div style={{"background": "var(--color-bg-light-orange)", "borderLeft": "4px solid var(--color-gold)", "padding": "1.25rem", "borderRadius": "4px", "fontSize": "0.88rem", "color": "var(--color-text-muted)", "lineHeight": "1.6"}}>
            <strong>📌 Important Cadre Note:</strong>
 Post availability and eligibility requirements may vary by recruitment cycle. Candidates should refer to the latest official MPSC notification for the applicable examination. 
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
          <picture className="flagship-banner__img flagship-banner__img--rajyaseva">
            <img className="img-full flagship-banner__img-rajyaseva" src="/assets/img/courses/rajyaseva-hero.png" alt="MPSC Rajyaseva Coaching at Lakshya Career Academy" width="1024" height="409" decoding="async" fetchPriority="high" />
          </picture>
          <span className="flagship-banner__header-txt">
            <span className="pulse-indicator" style={{"marginRight": "6px"}} />
 State Administrative Services • Class I & II 
          </span>
          <div className="flagship-banner__content txt-colorway-light">
            <h1 className="flagship-banner__title">
              <span data-fit-txt="">RAJYASEVA</span>
            </h1>
          </div>
          <div className="flagship-banner__txt">
            <p className="flagship-banner__txt-col">
Deputy Collector & DySP
              <br />
Class I Leadership Cadre 
            </p>
            <p className="flagship-banner__txt-col">
1-Year Comprehensive Track
              <br />
Prelims • Mains • Interview 
            </p>
          </div>
        </div>
      </section>

      <section className="section-text-content pv-large bg-colorway-beige">
        <div className="section section--medium">
          <div className="content txt-center" data-animate="fade">
            <span className="txt-script" style={{"marginBottom": "0.5rem"}}>The Premier State Examination</span>
            <p style={{"marginBottom": "2rem"}}>
              <span className="h4" style={{"color": "var(--color-slate)", "fontWeight": "500"}}>"Rajyaseva represents the highest administrative calling in Maharashtra. Success demands strategic breadth, analytical depth, and consistent answer-writing discipline." </span>
            </p>
            <p className="lead">The Maharashtra Public Service Commission (MPSC) conducts the State Services Examination (Rajyaseva) to select officers who direct the administrative machinery of the state. At The Lakshya Career Academy, our 1-Year Integrated Program transforms serious aspirants through structured milestone tracking, personal mentor reviews every 15 days, and direct coaching under Atul Nikumbh sir. </p>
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
                <h2 className="h4" style={{"color": "var(--color-slate)", "marginTop": "0.25rem", "marginBottom": "1rem"}}>Rajyaseva Foundation Batch</h2>
                <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "marginBottom": "1.5rem", "lineHeight": "1.6"}}>1-Year Integrated Classroom Program at Pandit Colony Campus, Nashik. </p>
                <div style={{"background": "var(--color-bg-light-orange)", "padding": "1.25rem", "borderRadius": "6px", "marginBottom": "1.5rem", "fontSize": "0.85rem"}}>
                  <div style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem"}}>
                    <strong>Cohort Size:</strong>
 
                    <span>Max 30 Students</span>
                  </div>
                  <div style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem"}}>
                    <strong>Medium:</strong>
 
                    <span>Marathi & Semi-English</span>
                  </div>
                  <div style={{"display": "flex", "justifyContent": "space-between", "marginBottom": "0.5rem"}}>
                    <strong>Study Notes:</strong>
 
                    <span>Printed Digests Included</span>
                  </div>
                  <div style={{"display": "flex", "justifyContent": "space-between"}}>
                    <strong>Test Series:</strong>
 
                    <span>15-Day Cycle + Prelims Mocks</span>
                  </div>
                </div>
                <div style={{"display": "flex", "flexDirection": "column", "gap": "0.75rem"}}>
                  <a href="#popover-start-your-journey" onClick={(e) => { e.preventDefault(); openEnquiry(COURSE_NAME); }} className="btn btn--regular btn--burgundy btn--full">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Enquire for Admission">Enquire for Admission</span>
                    </span>
                  </a>
                  <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Academy%2C%20I%20want%20to%20enquire%20about%20Rajyaseva%20coaching." target="_blank" className="btn btn--regular btn--gold btn--full">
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
        heading="Book a Rajyaseva Consultation"
        description="Meet founder directors Atul Nikumbh & Nishant Pawar at our Pandit Colony campus in Nashik for a diagnostic MPSC syllabus discussion and course roadmap."
        defaultCourse={COURSE_NAME}
        submitLabel="Request Strategy Call 📞"
      />

      <FinalCtaBanner defaultCourse={COURSE_NAME} />
    </MainLayout>
  );
}
