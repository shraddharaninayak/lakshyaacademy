import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import { CourseConsultationSection } from '../components/sections/CourseConsultationSection';
import FinalCtaBanner from '../components/common/FinalCtaBanner';

export default function Courses() {
  const [filter, setFilter] = useState('all');

  return (
    <MainLayout>
      <section className="section-flagship-banner">
        <div className="flagship-banner" data-parallax="">
          <picture className="flagship-banner__img">
            <img className="img-full" src="/assets/img/gallery/updated/15.JPG" alt="MPSC Classroom Lecture and Class Notes Study at Lakshya Career Academy Nashik" width="853" height="1280" decoding="async" loading="lazy" />
          </picture>
          <span className="flagship-banner__header-txt">
            <span className="pulse-indicator" style={{"marginRight": "6px"}} />
 Comprehensive Curriculum • All 7 Syllabi 
          </span>
          <div className="flagship-banner__content txt-colorway-light">
            <h1 className="flagship-banner__title">
              <span data-fit-txt="">ACADEMIC CATALOG</span>
            </h1>
          </div>
          <div className="flagship-banner__txt">
            <p className="flagship-banner__txt-col">
MPSC State Services & Combine
              <br />
Rajyaseva, PSI, STI & ASO 
            </p>
            <p className="flagship-banner__txt-col">
Direct State Recruitment
              <br />
Saralseva & Talathi Bharti 
            </p>
          </div>
        </div>
      </section>

      <section className="section-text-content pv-large bg-colorway-beige">
        <div className="section section--medium">
          <div className="content txt-center" data-animate="fade">
            <span className="txt-script" style={{"marginBottom": "0.5rem"}}>Rigorous Pedagogy</span>
            <p style={{"marginBottom": "2rem"}}>
              <span className="h4" style={{"color": "var(--color-slate)", "fontWeight": "500"}}>"Every examination demands a tailored blueprint. We do not apply generic coaching to specialized cadres." </span>
            </p>
            <p className="lead">The Lakshya Career Academy delivers structured coaching for all 7 major competitive examination streams in Maharashtra. Every course is rooted in our core framework: limited batches of 30 students, 15-day syllabus & test cycles, complete printed study materials, and direct personal guidance from founder directors Atul Nikumbh, Nishant Pawar, and Pranjal Nikumbh. </p>
          </div>
        </div>
      </section>

      <section className="section-programs-grid pv-large bg-colorway-dark-beige" id="programs-list">
        <div className="section section--large">
          <div className="section-header txt-center mb-medium" data-animate="fade">
            <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Program Catalog</span>
            <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem"}}>Choose Your Administrative Path</h2>
            <p className="lead" style={{"maxWidth": "650px", "margin": "0.5rem auto 0"}}>Select a category below or explore each program's complete syllabus, marks distribution, and admission blueprint.</p>
            <div className="filter-btn-group">
              <button onClick={() => setFilter("all")} className={`btn btn--small filter-btn${filter === "all" ? " btn--burgundy active" : " btn--gold"}`} data-filter="all">All 7 Programs</button>
              <button onClick={() => setFilter("state-services")} className={`btn btn--small filter-btn${filter === "state-services" ? " btn--burgundy active" : " btn--gold"}`} data-filter="state-services">State Services (Rajyaseva)</button>
              <button onClick={() => setFilter("combine")} className={`btn btn--small filter-btn${filter === "combine" ? " btn--burgundy active" : " btn--gold"}`} data-filter="combine">Combine Group B (PSI / STI / ASO)</button>
              <button onClick={() => setFilter("direct-recruitment")} className={`btn btn--small filter-btn${filter === "direct-recruitment" ? " btn--burgundy active" : " btn--gold"}`} data-filter="direct-recruitment">Saralseva & Talathi</button>
            </div>
          </div>
          <div className="grid grid-3" data-animate="fade">
            <article className="card-bespoke course-item" data-course-category="state-services" style={{display: filter === "all" || filter === "state-services" ? "flex" : "none"}}>
              <div className="card-bespoke__visual">
                <img src="/assets/img/gallery/updated/15.JPG" alt="MPSC Classroom Lecture and Class Notes Study at Lakshya Career Academy Nashik" width="853" height="1280" decoding="async" loading="lazy" />
                <span className="card-bespoke__badge card-bespoke__badge--burgundy">MPSC State Services </span>
              </div>
              <div className="card-bespoke__body">
                <h3 className="card-bespoke__title">Rajyaseva Examination</h3>
                <p className="card-bespoke__desc">Comprehensive preparation for Maharashtra Civil Services Class I and Class II officer cadres: Deputy Collector, DySP, Assistant Commissioner of State Tax, and Tahasildar. </p>
                <div className="card-bespoke__specs">
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Stages:</span>
                    <span className="card-bespoke__spec-val">Prelims + Mains + Interview</span>
                  </div>
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Prelims:</span>
                    <span className="card-bespoke__spec-val">GS (200M) + CSAT (200M)</span>
                  </div>
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Mains:</span>
                    <span className="card-bespoke__spec-val">7 Papers (1,250 Merit M)</span>
                  </div>
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Interview:</span>
                    <span className="card-bespoke__spec-val">175 Marks Panel</span>
                  </div>
                </div>
                <div className="card-bespoke__actions">
                  <Link to="/course-rajyaseva" className="btn btn--small btn--burgundy" style={{"flex": "1", "textAlign": "center"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Detailed Syllabus">Detailed Syllabus</span>
                    </span>
                  </Link>
                  <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Academy%2C%20I%20want%20to%20enquire%20about%20Rajyaseva%20coaching." target="_blank" className="btn btn--small btn--gold">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Enquire">Enquire</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>
            <article className="card-bespoke course-item" data-course-category="combine" style={{display: filter === "all" || filter === "combine" ? "flex" : "none"}}>
              <div className="card-bespoke__visual">
                <img src="/assets/img/gallery/updated/26.JPG" alt="MPSC Combine Group B Preparation" width="1280" height="853" decoding="async" loading="lazy" />
                <span className="card-bespoke__badge card-bespoke__badge--gold">Group B Joint Exam </span>
              </div>
              <div className="card-bespoke__body">
                <h3 className="card-bespoke__title">Combine Group B (PSI/STI/ASO)</h3>
                <p className="card-bespoke__desc">Unified preliminary examination coaching for Police Sub-Inspector, State Tax Inspector, and Assistant Section Officer posts with specialized Mains focus. </p>
                <div className="card-bespoke__specs">
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Age Limit:</span>
                    <span className="card-bespoke__spec-val">18-38 yrs (Open) / 43 (Res)</span>
                  </div>
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Prelims:</span>
                    <span className="card-bespoke__spec-val">100 Marks (1 Hour Common)</span>
                  </div>
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Mains:</span>
                    <span className="card-bespoke__spec-val">200 Marks (P1: Lang + P2: GS)</span>
                  </div>
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Batch Size:</span>
                    <span className="card-bespoke__spec-val">Strictly 30 Students</span>
                  </div>
                </div>
                <div className="card-bespoke__actions">
                  <Link to="/course-combine" className="btn btn--small btn--burgundy" style={{"flex": "1", "textAlign": "center"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Detailed Syllabus">Detailed Syllabus</span>
                    </span>
                  </Link>
                  <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Academy%2C%20I%20want%20to%20enquire%20about%20Combine%20Group%20B%20coaching." target="_blank" className="btn btn--small btn--gold">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Enquire">Enquire</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>
            <article className="card-bespoke course-item" data-course-category="combine" style={{display: filter === "all" || filter === "combine" ? "flex" : "none"}}>
              <div className="card-bespoke__visual">
                <img src="/assets/img/gallery/updated/18.JPG" alt="PSI Mains & Physical Coaching" width="1280" height="853" decoding="async" loading="lazy" />
                <span className="card-bespoke__badge card-bespoke__badge--burgundy">Police Cadre </span>
              </div>
              <div className="card-bespoke__body">
                <h3 className="card-bespoke__title">PSI Mains Examination</h3>
                <p className="card-bespoke__desc">Specialized coaching for Police Sub-Inspector mains including Indian Penal Code (IPC), CrPC, Evidence Act, Bombay Police Act, 100M Ground Physical, and 40M Interview. </p>
                <div className="card-bespoke__specs">
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Paper 1:</span>
                    <span className="card-bespoke__spec-val">100M (Marathi & English)</span>
                  </div>
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Paper 2:</span>
                    <span className="card-bespoke__spec-val">100M (GS & Special Acts)</span>
                  </div>
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Physical:</span>
                    <span className="card-bespoke__spec-val">100 Marks Ground Drills</span>
                  </div>
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Interview:</span>
                    <span className="card-bespoke__spec-val">40 Marks Board</span>
                  </div>
                </div>
                <div className="card-bespoke__actions">
                  <Link to="/course-psi" className="btn btn--small btn--burgundy" style={{"flex": "1", "textAlign": "center"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Detailed Syllabus">Detailed Syllabus</span>
                    </span>
                  </Link>
                  <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Academy%2C%20I%20want%20to%20enquire%20about%20PSI%20Mains%20coaching." target="_blank" className="btn btn--small btn--gold">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Enquire">Enquire</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>
            <article className="card-bespoke course-item" data-course-category="combine" style={{display: filter === "all" || filter === "combine" ? "flex" : "none"}}>
              <div className="card-bespoke__visual">
                <img src="/Website/Gallary-Photo/15.jpg" alt="Sales Tax Inspector Coaching" width="1280" height="960" decoding="async" loading="lazy" />
                <span className="card-bespoke__badge card-bespoke__badge--gold">Taxation & Finance </span>
              </div>
              <div className="card-bespoke__body">
                <h3 className="card-bespoke__title">Sales Tax Inspector (STI)</h3>
                <p className="card-bespoke__desc">Focused coaching for STI main examination with deep mastery on Maharashtra economy, state revenue, GST, central/state budgets, and economic planning. </p>
                <div className="card-bespoke__specs">
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Core Focus:</span>
                    <span className="card-bespoke__spec-val">Economics, Planning & GST</span>
                  </div>
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Paper 1:</span>
                    <span className="card-bespoke__spec-val">100M (Marathi & English)</span>
                  </div>
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Paper 2:</span>
                    <span className="card-bespoke__spec-val">100M (General Studies & Eco)</span>
                  </div>
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Mentorship:</span>
                    <span className="card-bespoke__spec-val">15-Day Written Review</span>
                  </div>
                </div>
                <div className="card-bespoke__actions">
                  <Link to="/course-sti" className="btn btn--small btn--burgundy" style={{"flex": "1", "textAlign": "center"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Detailed Syllabus">Detailed Syllabus</span>
                    </span>
                  </Link>
                  <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Academy%2C%20I%20want%20to%20enquire%20about%20STI%20coaching." target="_blank" className="btn btn--small btn--gold">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Enquire">Enquire</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>
            <article className="card-bespoke course-item" data-course-category="combine" style={{display: filter === "all" || filter === "combine" ? "flex" : "none"}}>
              <div className="card-bespoke__visual">
                <img src="/Website/Gallary-Photo/14.jpg" alt="ASO Mains Preparation" width="1280" height="960" decoding="async" loading="lazy" />
                <span className="card-bespoke__badge card-bespoke__badge--burgundy">Secretariat Administration </span>
              </div>
              <div className="card-bespoke__body">
                <h3 className="card-bespoke__title">ASO Mains Examination</h3>
                <p className="card-bespoke__desc">Assistant Section Officer main exam preparation focusing on Indian Constitution, RTI Act 2005, IT Act, Secretariat Manual procedures, and Governance. </p>
                <div className="card-bespoke__specs">
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Paper 1:</span>
                    <span className="card-bespoke__spec-val">100M (Marathi & English)</span>
                  </div>
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Paper 2:</span>
                    <span className="card-bespoke__spec-val">100M (Polity & Governance)</span>
                  </div>
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Special Acts:</span>
                    <span className="card-bespoke__spec-val">RTI & Information Tech</span>
                  </div>
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Selection:</span>
                    <span className="card-bespoke__spec-val">Direct Written Merit (200M)</span>
                  </div>
                </div>
                <div className="card-bespoke__actions">
                  <Link to="/course-aso" className="btn btn--small btn--burgundy" style={{"flex": "1", "textAlign": "center"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Detailed Syllabus">Detailed Syllabus</span>
                    </span>
                  </Link>
                  <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Academy%2C%20I%20want%20to%20enquire%20about%20ASO%20coaching." target="_blank" className="btn btn--small btn--gold">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Enquire">Enquire</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>
            <article className="card-bespoke course-item" data-course-category="direct-recruitment" style={{display: filter === "all" || filter === "direct-recruitment" ? "flex" : "none"}}>
              <div className="card-bespoke__visual">
                <img src="/Website/Gallary-Photo/2.jpg" alt="Saralseva Direct Recruitment" width="1280" height="960" decoding="async" loading="lazy" />
                <span className="card-bespoke__badge card-bespoke__badge--gold">State Direct Recruitment </span>
              </div>
              <div className="card-bespoke__body">
                <h3 className="card-bespoke__title">Saralseva Examination</h3>
                <p className="card-bespoke__desc">Structured preparation for state-level direct recruitment exams: Clerk/Typist, Tax Assistant, Vanrakshak, and departmental recruitment under TCS & IBPS patterns. </p>
                <div className="card-bespoke__specs">
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Total Marks:</span>
                    <span className="card-bespoke__spec-val">200 Marks (100 Questions)</span>
                  </div>
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Marathi & Eng:</span>
                    <span className="card-bespoke__spec-val">50M Marathi + 50M English</span>
                  </div>
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">GK & Maths:</span>
                    <span className="card-bespoke__spec-val">50M GK + 50M Maths & Logic</span>
                  </div>
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Format:</span>
                    <span className="card-bespoke__spec-val">TCS & IBPS Computer Pattern</span>
                  </div>
                </div>
                <div className="card-bespoke__actions">
                  <Link to="/course-saralseva" className="btn btn--small btn--burgundy" style={{"flex": "1", "textAlign": "center"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Detailed Syllabus">Detailed Syllabus</span>
                    </span>
                  </Link>
                  <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Academy%2C%20I%20want%20to%20enquire%20about%20Saralseva%20coaching." target="_blank" className="btn btn--small btn--gold">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Enquire">Enquire</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>
            <article className="card-bespoke course-item" data-course-category="direct-recruitment" style={{display: filter === "all" || filter === "direct-recruitment" ? "flex" : "none"}}>
              <div className="card-bespoke__visual">
                <img src="/Website/Gallary-Photo/36.jpg" alt="Talathi Bharti Preparation" width="1280" height="720" decoding="async" loading="lazy" />
                <span className="card-bespoke__badge card-bespoke__badge--burgundy">Revenue Cadre </span>
              </div>
              <div className="card-bespoke__body">
                <h3 className="card-bespoke__title">Talathi Examination</h3>
                <p className="card-bespoke__desc">Targeted district-wise Talathi Bharti coaching with speed drills in Marathi Grammar, General Knowledge, and Numerical Aptitude tailored for revenue administration. </p>
                <div className="card-bespoke__specs">
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Total Marks:</span>
                    <span className="card-bespoke__spec-val">200 Marks (100 Questions)</span>
                  </div>
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Eligibility:</span>
                    <span className="card-bespoke__spec-val">Graduate (Any Stream) + MS-CIT</span>
                  </div>
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">Cadre:</span>
                    <span className="card-bespoke__spec-val">District Revenue Administration</span>
                  </div>
                  <div className="card-bespoke__spec-row">
                    <span className="card-bespoke__spec-label">PYQ Drills:</span>
                    <span className="card-bespoke__spec-val">Full District Question Bank</span>
                  </div>
                </div>
                <div className="card-bespoke__actions">
                  <Link to="/course-talathi" className="btn btn--small btn--burgundy" style={{"flex": "1", "textAlign": "center"}}>
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Detailed Syllabus">Detailed Syllabus</span>
                    </span>
                  </Link>
                  <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Academy%2C%20I%20want%20to%20enquire%20about%20Talathi%20Bharti%20coaching." target="_blank" className="btn btn--small btn--gold">
                    <span className="btn__txt">
                      <span className="btn__txt-inner" data-txt="Enquire">Enquire</span>
                    </span>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section-table-matrix pv-large bg-colorway-beige">
        <div className="section section--large">
          <div className="section-header txt-center mb-medium" data-animate="fade">
            <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Curriculum Comparison</span>
            <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem"}}>MPSC & State Services Examination Matrix</h2>
            <p className="lead" style={{"maxWidth": "650px", "margin": "0.5rem auto 0"}}>A comparative structural overview of preliminary, mains, and interview requirements across all 7 courses.</p>
          </div>
          <div className="table-matrix-wrapper" data-animate="fade">
            <table className="table-matrix">
              <thead>
                <tr>
                  <th>Program</th>
                  <th>Preliminary Exam</th>
                  <th>Mains Exam Format</th>
                  <th>Physical / Interview</th>
                  <th>Key Cadres</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{"fontWeight": "700", "color": "var(--color-burgundy)"}}>Rajyaseva (State Services)</td>
                  <td>GS (200M) + CSAT (200M)</td>
                  <td>7 Papers (1,250 Merit Marks)</td>
                  <td>175M Board Interview</td>
                  <td>Dy. Collector, DySP, Tahasildar</td>
                </tr>
                <tr>
                  <td style={{"fontWeight": "700", "color": "var(--color-burgundy)"}}>Combine Group B (Joint)</td>
                  <td>100 Marks (Common Objective)</td>
                  <td>200 Marks (Paper 1 & Paper 2)</td>
                  <td>Interview 40M / Physical 100M (PSI)</td>
                  <td>PSI, STI, ASO Joint Cadres</td>
                </tr>
                <tr>
                  <td style={{"fontWeight": "700", "color": "var(--color-burgundy)"}}>PSI Mains</td>
                  <td>Via Combine Group B (100M)</td>
                  <td>200 Marks (GS, Laws & Acts)</td>
                  <td>100M Ground + 40M Interview</td>
                  <td>Police Sub-Inspector (Home Dept)</td>
                </tr>
                <tr>
                  <td style={{"fontWeight": "700", "color": "var(--color-burgundy)"}}>Sales Tax Inspector (STI)</td>
                  <td>Via Combine Group B (100M)</td>
                  <td>200 Marks (Economics & GS)</td>
                  <td>Direct Cadre Merit Selection</td>
                  <td>State Tax Inspector (Finance Dept)</td>
                </tr>
                <tr>
                  <td style={{"fontWeight": "700", "color": "var(--color-burgundy)"}}>ASO Mains</td>
                  <td>Via Combine Group B (100M)</td>
                  <td>200 Marks (Polity & Secretariat)</td>
                  <td>Direct Cadre Merit Selection</td>
                  <td>Assistant Section Officer (Mantralaya)</td>
                </tr>
                <tr>
                  <td style={{"fontWeight": "700", "color": "var(--color-burgundy)"}}>Saralseva Exam</td>
                  <td>Single Combined 200M Exam</td>
                  <td>4 Sections (Marathi, Eng, GK, Maths)</td>
                  <td>Document Verification / Typing</td>
                  <td>Clerk/Typist, Tax Assistant</td>
                </tr>
                <tr>
                  <td style={{"fontWeight": "700", "color": "var(--color-burgundy)"}}>Talathi Examination</td>
                  <td>Single 200M Written Test</td>
                  <td>4 Core Sections (50M Each)</td>
                  <td>District Merit List</td>
                  <td>Talathi (Village Revenue Officer)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CourseConsultationSection
        heading="Book an Academic Consultation"
        description="Meet founder directors Atul Nikumbh & Nishant Pawar for a diagnostic syllabus discussion and course selection roadmap."
      />

      <FinalCtaBanner />
    </MainLayout>
  );
}
