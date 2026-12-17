import React, { useState, useEffect } from 'react';
import { ENQUIRY_COURSE_OPTIONS } from '../../data/navigation';
import { submitWhatsAppEnquiry } from '../../services/enquiryService';

export default function WhatsAppForm({
  variant = 'minimal', // 'minimal' | 'gold' | 'contact' | 'card'
  defaultCourse = 'Rajyaseva Examination (MPSC State Services)',
  includeStatus = false,
  includeCity = false,
  includeMessage = false,
  includeTimeSlot = false,
  fixedCourse = '',
  submitLabel = 'Submit via WhatsApp 💬',
  buttonClassName = 'btn btn--burgundy btn--regular btn--full',
  onSuccess
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState(fixedCourse || defaultCourse);
  const [status, setStatus] = useState('');
  const [city, setCity] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [message, setMessage] = useState('');
  const [alert, setAlert] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (fixedCourse) setCourse(fixedCourse);
    else if (defaultCourse) setCourse(defaultCourse);
  }, [defaultCourse, fixedCourse]);

  useEffect(() => {
    if (!alert) return;
    const t = setTimeout(() => setAlert(null), 4500);
    return () => clearTimeout(t);
  }, [alert]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = submitWhatsAppEnquiry({
      name,
      phone,
      course: fixedCourse || course,
      status,
      timeSlot,
      city: city || 'Nashik',
      userMessage: message
    });

    if (!res.ok) {
      setAlert({ type: 'error', text: res.error });
      return;
    }

    setAlert({ type: 'success', text: res.successMessage });
    setSubmitted(true);
    setName('');
    setPhone('');
    setMessage('');
    if (onSuccess) onSuccess(res);

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  const controlClass = variant === 'gold' ? 'form-control-gold' : 'form-control-minimal';
  const selectClass = variant === 'gold' ? 'form-select-gold' : 'form-select-minimal';

  return (
    <form className="js-whatsapp-form" onSubmit={handleSubmit}>
      {alert && (
        <div
          className="form-feedback-alert"
          style={{
            padding: '0.75rem 1rem',
            marginBottom: '1rem',
            borderRadius: '4px',
            fontSize: '0.88rem',
            lineHeight: 1.4,
            fontWeight: 500,
            backgroundColor: alert.type === 'success' ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
            color: alert.type === 'success' ? '#15803D' : '#B91C1C',
            border: `1px solid ${alert.type === 'success' ? 'rgba(34, 197, 94, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`
          }}
        >
          {alert.text}
        </div>
      )}

      {fixedCourse && <input type="hidden" name="course" value={fixedCourse} />}

      <div className="form-group-minimal">
        <input
          type="text"
          name="name"
          className={controlClass}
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
          className={controlClass}
          placeholder="WhatsApp / Mobile Number *"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
      </div>

      {!fixedCourse && (
        <div className="form-group-minimal">
          <select
            name="course"
            className={selectClass}
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            required
          >
            {ENQUIRY_COURSE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      )}

      {includeStatus && (
        <div className="form-group-minimal">
          <select
            name="status"
            className={selectClass}
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">Academic / Attempt Status (Optional)</option>
            <option value="Beginner (Final Year / Graduate)">Beginner (Final Year / Graduate)</option>
            <option value="1st Attempt / Foundation">1st Attempt / Foundation</option>
            <option value="Senior Aspirant (Mains / Interview Focus)">Senior Aspirant (Mains / Interview Focus)</option>
            <option value="Working Professional">Working Professional</option>
          </select>
        </div>
      )}

      {includeTimeSlot && (
        <div className="form-group-minimal">
          <select
            name="time_slot"
            className={selectClass}
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
          >
            <option value="">Preferred Visit Slot (Optional)</option>
            <option value="Morning (9:00 AM - 1:00 PM)">Morning (9:00 AM - 1:00 PM)</option>
            <option value="Afternoon (2:00 PM - 5:00 PM)">Afternoon (2:00 PM - 5:00 PM)</option>
            <option value="Evening (5:00 PM - 8:00 PM)">Evening (5:00 PM - 8:00 PM)</option>
          </select>
        </div>
      )}

      {includeCity && (
        <div className="form-group-minimal">
          <input
            type="text"
            name="city"
            className={controlClass}
            placeholder="City / District (e.g., Nashik, Ahmednagar)"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>
      )}

      {includeMessage && (
        <div className="form-group-minimal">
          <textarea
            name="message"
            className={controlClass}
            placeholder="Your Query / Message (Optional)"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
      )}

      <button type="submit" className={buttonClassName} disabled={submitted} style={{ marginTop: '1rem' }}>
        {submitted ? (
          <span style={{ color: '#22C55E', fontWeight: 700 }}>✓ Connected! Opening WhatsApp...</span>
        ) : (
          <span className="btn__txt"><span className="btn__txt-inner" data-txt={submitLabel}>{submitLabel}</span></span>
        )}
      </button>
    </form>
  );
}
