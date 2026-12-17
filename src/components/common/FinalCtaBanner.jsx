import React from 'react';
import { useUI } from '../../context/UIContext';

export default function FinalCtaBanner({
  sectionId = undefined,
  onContactPage = false,
  defaultCourse = '',
  descText = "Join Maharashtra's most disciplined MPSC mentorship academy. Limited to 30 aspirants per batch with structured 15-day review cycles under Atul Nikumbh, Nishant Pawar, and Pranjal Nikumbh.",
  showWhatsAppButton = true
}) {
  const { openEnquiry } = useUI();

  const handleEnquiryClick = (e) => {
    if (onContactPage) {
      e.preventDefault();
      const target = document.getElementById('consultation-form');
      if (target) {
        const top = Math.max(0, target.getBoundingClientRect().top + window.pageYOffset - 100);
        window.scrollTo({ top, behavior: 'smooth' });
        try {
          window.history.pushState(null, '', '#consultation-form');
        } catch {}
      }
    } else {
      e.preventDefault();
      openEnquiry(defaultCourse);
    }
  };

  return (
    <section id={sectionId} className="section-flagship-cta pv-large">
      <div className="section section--large">
        <div className="flagship-cta" data-animate="fade">
          <span className="flagship-cta__script">Begin Your Transformation</span>
          <h2 className="flagship-cta__title">Your Goal Needs a Plan.</h2>
          <p className="flagship-cta__desc">{descText}</p>
          <div className="flagship-cta__actions">
            <a
              href={onContactPage ? '#consultation-form' : '#popover-start-your-journey'}
              className="btn btn--gold btn--large"
              onClick={handleEnquiryClick}
            >
              <span className="btn__txt">
                <span className="btn__txt-inner" data-txt="Enquire Now / Book Session">Enquire Now / Book Session</span>
              </span>
            </a>
            <a
              href="tel:+917887878001"
              className="btn btn--outline btn--large"
              style={{ color: '#0D1B2A', borderColor: 'rgba(13,27,42,0.35)' }}
            >
              <span className="btn__txt">
                <span className="btn__txt-inner" data-txt="📞 +91 7887878001">📞 +91 7887878001</span>
              </span>
            </a>
            {showWhatsAppButton && (
              <a
                href="https://wa.me/917887878001?text=Hello%20Lakshya%20Career%20Academy%2C%20I%20would%20like%20to%20know%20more%20about%20your%20courses."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline btn--large"
                style={{ color: '#25D366', borderColor: '#25D366', fontWeight: 700 }}
              >
                <span className="btn__txt">
                  <span className="btn__txt-inner" data-txt="💬 Chat on WhatsApp">💬 Chat on WhatsApp</span>
                </span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
