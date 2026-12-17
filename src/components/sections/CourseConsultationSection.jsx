import React from 'react';
import MaterialRequestForm from '../common/MaterialRequestForm';
import WhatsAppForm from '../common/WhatsAppForm';

export function MaterialOrderSection({
  eyebrow = 'Request Class Material',
  title = 'Order Class Material & Test Series',
  description = 'Request hard-copy printed booklets, classroom magazines, or enroll in upcoming OMR & descriptive evaluation batches directly on WhatsApp.',
  defaultMaterial = 'Class Notes (Subjectwise Summaries)'
}) {
  return (
    <section className="section-form pv-large bg-colorway-beige" id="material-order">
      <div className="section section--medium">
        <div className="form-alt" data-animate="fade">
          <div className="form-alt__header">
            <span className="txt-script" style={{ color: 'var(--color-gold)' }}>{eyebrow}</span>
            <h2 className="h3" style={{ color: '#fff', marginTop: '0.25rem' }}>{title}</h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '0.5rem', fontSize: '0.95rem' }}>
              {description}
            </p>
          </div>
          <div className="form-alt__body">
            <MaterialRequestForm defaultMaterial={defaultMaterial} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function CourseConsultationSection({
  heading = 'Book a Consultation',
  description = 'Meet founder directors Atul Nikumbh & Nishant Pawar at our Pandit Colony campus in Nashik for a diagnostic MPSC syllabus discussion and course roadmap.',
  defaultCourse = 'Rajyaseva Examination (MPSC State Services)',
  submitLabel = 'Request Strategy Call 📞'
}) {
  return (
    <section className="section-form pv-large bg-colorway-beige" id="course-consultation">
      <div className="section section--medium">
        <div className="form-alt" data-animate="fade">
          <div className="form-alt__header">
            <span className="txt-script" style={{ color: 'var(--color-gold)' }}>Plan Your Strategy</span>
            <h2 className="h3" style={{ color: '#fff', marginTop: '0.25rem' }}>{heading}</h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '0.5rem', fontSize: '0.95rem' }}>
              {description}
            </p>
          </div>
          <div className="form-alt__body">
            <WhatsAppForm
              variant="minimal"
              fixedCourse={defaultCourse}
              includeStatus={true}
              submitLabel={submitLabel}
              buttonClassName="btn btn--burgundy btn--regular btn--full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
