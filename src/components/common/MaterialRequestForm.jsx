import React, { useState, useEffect } from 'react';
import { ENQUIRY_COURSE_OPTIONS } from '../../data/navigation';
import { submitMaterialRequest } from '../../services/enquiryService';

export default function MaterialRequestForm({ defaultMaterial = 'Class Notes (Subjectwise Summaries)' }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState(ENQUIRY_COURSE_OPTIONS[0].value);
  const [materialType, setMaterialType] = useState(defaultMaterial);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    setMaterialType(defaultMaterial);
  }, [defaultMaterial]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = submitMaterialRequest({ name, phone, course, materialType });
    if (!res.ok) {
      setFeedback({ type: 'error', text: res.error });
      return;
    }
    setFeedback({ type: 'success', url: res.targetDoc });
  };

  return (
    <form className="js-material-download-form" onSubmit={handleSubmit}>
      <div className="form-group-minimal">
        <input
          type="text"
          name="name"
          className="form-control"
          placeholder="Full Name *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div className="form-group-minimal">
        <input
          type="tel"
          name="phone"
          className="form-control"
          placeholder="Mobile Contact Number *"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
      </div>
      <div className="form-group-minimal">
        <select
          name="course"
          className="form-select"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        >
          {ENQUIRY_COURSE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
      <div className="form-group-minimal">
        <select
          name="material_type"
          className="form-select"
          value={materialType}
          onChange={(e) => setMaterialType(e.target.value)}
          required
        >
          <option value="Class Notes (Subjectwise Summaries)">Class Notes (Subjectwise Summaries)</option>
          <option value="Monthly Current Affairs Magazine">Monthly Current Affairs Magazine</option>
          <option value="Prelims & Mains Test Series Papers">Prelims &amp; Mains Test Series Papers</option>
        </select>
      </div>

      {feedback && (
        <div
          id="material-form-feedback"
          style={{
            display: 'block',
            padding: '0.85rem 1rem',
            borderRadius: '4px',
            fontSize: '0.9rem',
            fontWeight: 600,
            marginBottom: '0.75rem',
            background: feedback.type === 'success' ? '#DCFCE7' : '#FEE2E2',
            color: feedback.type === 'success' ? '#166534' : '#991B1B'
          }}
        >
          {feedback.type === 'error' ? (
            feedback.text
          ) : (
            <>
              ✓ Request registered! Opening your resource PDF...
              <br />
              <a
                href={feedback.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#0D1B2A', textDecoration: 'underline', fontWeight: 700, display: 'inline-block', marginTop: '0.4rem' }}
              >
                Click here if PDF did not open ↗
              </a>
            </>
          )}
        </div>
      )}

      <button type="submit" className="btn btn--gold btn--regular btn--full" style={{ marginTop: '0.5rem' }}>
        <span className="btn__txt"><span className="btn__txt-inner" data-txt="Submit & Access Material">Submit &amp; Access Material</span></span>
      </button>
    </form>
  );
}
