import React from 'react';
import { useUI } from '../../context/UIContext';
import WhatsAppForm from './WhatsAppForm';

export default function EnquiryPopover() {
  const { isEnquiryOpen, activeCourse, closeEnquiry } = useUI();

  return (
    <aside className={`popover${isEnquiryOpen ? ' is-active' : ''}`} id="popover-start-your-journey">
      <div className="popover__overlay" data-popover-target="start-your-journey" onClick={closeEnquiry} />
      <div className="popover__inner">
        <header
          className="popover__header"
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}
        >
          <h2 className="popover__header-title txt-script" style={{ color: 'var(--color-burgundy)', fontSize: '1.75rem' }}>
            Make an Enquiry
          </h2>
          <button
            type="button"
            className="popover__header-close"
            style={{ fontSize: '1.5rem', color: 'var(--color-text-dark)', cursor: 'pointer' }}
            aria-label="Close popover"
            onClick={closeEnquiry}
          >
            &times;
          </button>
        </header>
        <div className="popover__content">
          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
            Please complete the details below and an academic counselor will connect with you on WhatsApp.
          </p>
          <WhatsAppForm defaultCourse={activeCourse || 'Rajyaseva Examination (MPSC State Services)'} />
        </div>
      </div>
    </aside>
  );
}
