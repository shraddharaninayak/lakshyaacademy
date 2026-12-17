import React from 'react';
import '../styles/contact.css';
import MainLayout from '../layouts/MainLayout';
import WhatsAppForm from '../components/common/WhatsAppForm';
import AppPromoBanner from '../components/common/AppPromoBanner';
import FinalCtaBanner from '../components/common/FinalCtaBanner';

export default function Contact() {
  return (
    <MainLayout showEnquiryPopover={false}>
      <section className="section-flagship-banner">
        <div className="flagship-banner flagship-banner--contact" data-parallax="">
          <picture className="flagship-banner__img flagship-banner__img--contact">
            <img className="img-full" src="/assets/img/contact-hero.jpg" alt="Admissions Desk and Executive Counseling Campus at Lakshya Career Academy Nashik" fetchPriority="high" style={{"objectPosition": "center center"}} width="1024" height="576" decoding="async" loading="lazy" />
          </picture>
          <div className="flagship-banner__overlay" />
          <span className="flagship-banner__header-txt">
            <span className="pulse-indicator" style={{"marginRight": "6px"}} />
 Pandit Colony Campus • Nashik 
          </span>
          <div className="flagship-banner__content txt-colorway-light">
            <h1 className="flagship-banner__title">
              <span data-fit-txt="">CONTACT & VISIT</span>
            </h1>
          </div>
          <div className="flagship-banner__txt">
            <p className="flagship-banner__txt-col">
1-on-1 Academic Counseling
              <br />
Meet Founder Directors 
            </p>
            <p className="flagship-banner__txt-col">
Pandit Colony, Nashik
              <br />
Direct WhatsApp Concierge 
            </p>
          </div>
        </div>
      </section>

      <section className="section-text-content pv-large bg-colorway-beige">
        <div className="section section--medium">
          <div className="content txt-center" data-animate="fade">
            <span className="txt-script" style={{"marginBottom": "0.5rem"}}>Admissions & Consultation</span>
            <p style={{"marginBottom": "2rem"}}>
              <span className="h4" style={{"color": "var(--color-slate)", "fontWeight": "500"}}>"The first step toward becoming an administrative officer is a diagnostic discussion on syllabus strategy." </span>
            </p>
            <p className="lead">Whether you are beginning your preparation during graduation, transitioning from private employment, or targeting top cadre ranks in your next attempt, our founder directors Atul Nikumbh, Nishant Pawar, and Pranjal Nikumbh are available to review your academic timeline at our Pandit Colony campus in Nashik. </p>
          </div>
        </div>
      </section>

      <section className="section-contact-details pv-large bg-colorway-dark-beige" id="contact-info-section">
        <div className="section section--large">
          <div className="grid grid-2" style={{"gap": "3.5rem", "alignItems": "flex-start"}}>
            <div>
              <span className="txt-uppercase-cap" style={{"color": "var(--color-gold)"}}>Campus Information</span>
              <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem", "marginBottom": "2rem"}}>Admissions Office & Reading Hall</h2>
              <div style={{"display": "flex", "flexDirection": "column", "gap": "1.5rem"}}>
                <div className="card-bespoke" style={{"padding": "2rem", "background": "#fff", "borderLeft": "4px solid var(--color-burgundy)", "borderRadius": "8px", "boxShadow": "0 4px 20px rgba(0,0,0,0.04)"}}>
                  <div style={{"display": "flex", "gap": "1rem", "alignItems": "flex-start"}}>
                    <span style={{"fontSize": "1.75rem", "lineHeight": "1"}}>🏛️</span>
                    <div style={{"flex": "1"}}>
                      <h3 className="h5" style={{"color": "var(--color-slate)", "marginBottom": "0.5rem"}}>Lakshya Career Academy</h3>
                      <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "0.75rem"}}>
                        <strong>City:</strong>
 Nashik
                        <br />
                        <strong>Examinations:</strong>
 MPSC, UPSC, PSI, STI and ASO 
                      </p>
                      <div style={{"display": "flex", "flexWrap": "wrap", "gap": "0.4rem", "marginTop": "0.5rem"}}>
                        <span style={{"background": "rgba(139, 30, 30, 0.08)", "color": "var(--color-burgundy)", "fontSize": "0.75rem", "fontWeight": "700", "padding": "0.2rem 0.55rem", "borderRadius": "4px"}}>MPSC</span>
                        <span style={{"background": "rgba(139, 30, 30, 0.08)", "color": "var(--color-burgundy)", "fontSize": "0.75rem", "fontWeight": "700", "padding": "0.2rem 0.55rem", "borderRadius": "4px"}}>UPSC</span>
                        <span style={{"background": "rgba(139, 30, 30, 0.08)", "color": "var(--color-burgundy)", "fontSize": "0.75rem", "fontWeight": "700", "padding": "0.2rem 0.55rem", "borderRadius": "4px"}}>PSI</span>
                        <span style={{"background": "rgba(139, 30, 30, 0.08)", "color": "var(--color-burgundy)", "fontSize": "0.75rem", "fontWeight": "700", "padding": "0.2rem 0.55rem", "borderRadius": "4px"}}>STI</span>
                        <span style={{"background": "rgba(139, 30, 30, 0.08)", "color": "var(--color-burgundy)", "fontSize": "0.75rem", "fontWeight": "700", "padding": "0.2rem 0.55rem", "borderRadius": "4px"}}>ASO</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card-bespoke" style={{"padding": "2rem", "background": "#fff", "borderLeft": "4px solid var(--color-slate)", "borderRadius": "8px", "boxShadow": "0 4px 20px rgba(0,0,0,0.04)"}}>
                  <div style={{"display": "flex", "gap": "1rem", "alignItems": "flex-start"}}>
                    <span style={{"fontSize": "1.75rem", "lineHeight": "1"}}>📍</span>
                    <div>
                      <h3 className="h5" style={{"color": "var(--color-slate)", "marginBottom": "0.5rem"}}>Campus Location</h3>
                      <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "0.75rem"}}>
Pandit Colony, Near Sharanpur Road,
                        <br />
Nashik, Maharashtra - 422002 
                      </p>
                      <a href="https://maps.google.com/?q=The+Lakshya+Career+Academy+Pandit+Colony+Nashik" target="_blank" rel="noopener noreferrer" style={{"display": "inline-block", "fontSize": "0.85rem", "fontWeight": "700", "color": "var(--color-burgundy)", "marginTop": "0.75rem"}}>Open in Google Maps → </a>
                    </div>
                  </div>
                </div>
                <div className="card-bespoke" style={{"padding": "2rem", "background": "#fff", "borderLeft": "4px solid var(--color-gold)", "borderRadius": "8px", "boxShadow": "0 4px 20px rgba(0,0,0,0.04)"}}>
                  <div style={{"display": "flex", "gap": "1rem", "alignItems": "flex-start"}}>
                    <span style={{"fontSize": "1.75rem", "lineHeight": "1"}}>📞</span>
                    <div style={{"flex": "1"}}>
                      <h3 className="h5" style={{"color": "var(--color-slate)", "marginBottom": "0.5rem"}}>Admissions & Student Helpline</h3>
                      <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "0.85rem"}}>Direct telephone lines for admission enquiries and counseling appointments: </p>
                      <div style={{"display": "flex", "gap": "1rem", "flexWrap": "wrap"}}>
                        <a href="tel:+917887878001" className="btn btn--small btn--outline" style={{"borderColor": "var(--color-burgundy)", "color": "var(--color-burgundy)", "fontWeight": "700", "fontSize": "0.95rem"}}>📞 +91 7887878001 </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card-bespoke" style={{"padding": "2rem", "background": "#fff", "borderLeft": "4px solid #25D366", "borderRadius": "8px", "boxShadow": "0 4px 20px rgba(0,0,0,0.04)"}}>
                  <div style={{"display": "flex", "gap": "1rem", "alignItems": "flex-start"}}>
                    <span style={{"fontSize": "1.75rem", "lineHeight": "1"}}>💬</span>
                    <div style={{"flex": "1"}}>
                      <h3 className="h5" style={{"color": "var(--color-slate)", "marginBottom": "0.5rem"}}>Chat on WhatsApp</h3>
                      <p className="txt-tiny" style={{"color": "var(--color-text-secondary)", "lineHeight": "1.6", "marginBottom": "0.85rem"}}>Connect directly on WhatsApp with our academic counselors: </p>
                      <div style={{"display": "flex", "gap": "0.75rem", "flexWrap": "wrap"}}>
                        <a href="https://wa.me/917887878001?text=Hello%20Lakshya%20Career%20Academy%2C%20I%20would%20like%20to%20know%20more%20about%20your%20courses." target="_blank" rel="noopener noreferrer" className="btn btn--small" style={{"background": "#25D366", "color": "#fff", "fontWeight": "700", "boxShadow": "0 4px 12px rgba(37,211,102,0.3)"}}>
                          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style={{"display": "inline-block", "verticalAlign": "-2px", "marginRight": "4px"}}>
                            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2ZM12.05 20.16C10.57 20.16 9.12 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.8 7.37 7.5 3.67 12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.16 12.05 20.16ZM16.57 14.39C16.32 14.27 15.11 13.67 14.88 13.59C14.66 13.5 14.49 13.46 14.33 13.71C14.16 13.95 13.69 14.51 13.55 14.67C13.4 14.83 13.26 14.85 13.01 14.73C12.76 14.6 11.96 14.34 11.01 13.49C10.27 12.83 9.77 12.01 9.63 11.76C9.48 11.51 9.61 11.38 9.74 11.25C9.85 11.14 9.99 10.96 10.11 10.82C10.23 10.68 10.28 10.57 10.36 10.41C10.44 10.24 10.4 10.1 10.34 9.97C10.28 9.85 9.78 8.63 9.58 8.13C9.37 7.64 9.17 7.71 9.02 7.7C8.87 7.7 8.71 7.7 8.54 7.7C8.38 7.7 8.11 7.76 7.88 8.01C7.66 8.25 7.03 8.84 7.03 10.04C7.03 11.24 7.91 12.39 8.03 12.55C8.15 12.72 9.75 15.19 12.21 16.25C12.8 16.5 13.25 16.65 13.61 16.77C14.2 16.96 14.74 16.93 15.17 16.87C15.65 16.8 16.64 16.27 16.85 15.69C17.05 15.11 17.05 14.62 16.99 14.51C16.93 14.41 16.82 14.51 16.57 14.39Z" />
                          </svg>
WhatsApp (+91 7887878001) 
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <span className="txt-uppercase-cap" style={{"color": "var(--color-burgundy)"}}>Admissions Desk</span>
              <h2 className="h3" style={{"color": "var(--color-slate)", "marginTop": "0.5rem", "marginBottom": "2rem"}}>Book a Strategy Consultation</h2>
              <div id="consultation-form" style={{"background": "#FFFFFF", "borderRadius": "8px", "padding": "2.25rem", "boxShadow": "0 10px 30px rgba(0,0,0,0.05)", "border": "1px solid var(--color-border-subtle)", "borderTop": "4px solid var(--color-burgundy)"}}>
                <WhatsAppForm variant="contact" includeStatus={true} includeTimeSlot={true} includeMessage={true} submitLabel="Submit via WhatsApp 💬" />
              </div>
            </div>
          </div>
          <AppPromoBanner marginTop="4.5rem" />
        </div>
      </section>

      <FinalCtaBanner onContactPage={true} showWhatsAppButton={false} />
    </MainLayout>
  );
}
