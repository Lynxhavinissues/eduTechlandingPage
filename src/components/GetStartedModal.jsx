import React, { useEffect, useRef, useState } from 'react';
import './GetStartedModal.css';

function GlassSelect({ value, onChange, options, placeholder }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const selected = options.find((o) => o.value === value);

  return (
    <div className="gs-dropdown" ref={ref}>
      <button
        type="button"
        className="gs-dropdown-trigger"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className={selected ? '' : 'gs-dropdown-placeholder'}>
          {selected ? selected.label : placeholder}
        </span>
        <svg
          className="gs-dropdown-chevron"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 6l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <div className="gs-dropdown-menu" role="listbox">
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              role="option"
              aria-selected={opt.value === value}
              className={`gs-dropdown-option ${
                opt.value === value ? 'gs-dropdown-option--selected' : ''
              }`}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function GetStartedModal({ onClose }) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    college: '',
    yearOfStudy: '',
    department: '',
    experience: 'Beginner',
    aiGoal: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, []);

  const update = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim()) {
      setError('Please fill in your name, email, and phone number.');
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = import.meta.env.VITE_FORM_ENDPOINT_HERO;
      if (endpoint) {
        await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            ...form,
            agreed: true,
            submittedAt: new Date().toISOString(),
          }),
        });
      }
      const link = document.createElement('a');
      link.href = '/assets/Gen%20AI%20Cohort%20Syllabus.pdf';
      link.download = 'Gen AI Cohort Syllabus.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setSubmitted(true);
    } catch {
      setError('Could not submit right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="gs-modal-backdrop" onClick={onClose}>
      <div
        className="gs-modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="gs-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="gs-modal-close"
          onClick={onClose}
          aria-label="Close"
        >
          ✕
        </button>

        {submitted ? (
          <div className="gs-success">
            <h3 className="gs-success-title">You&apos;re in.</h3>
            <p className="gs-success-copy">
              We&apos;ve received your details and will reach out shortly with
              the next steps.
            </p>
            <button type="button" className="gs-submit-btn" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="gs-modal-header">
              <h3 id="gs-modal-title" className="gs-modal-title">
                Start Your Journey
              </h3>
              <p className="gs-modal-subtitle">
                Tell us a bit about yourself and we&apos;ll get you set up.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="gs-form-grid">
                <div className="gs-field">
                  <label className="gs-label">Full Name *</label>
                  <input
                    className="gs-input"
                    type="text"
                    value={form.fullName}
                    onChange={update('fullName')}
                    required
                  />
                </div>

                <div className="gs-field">
                  <label className="gs-label">Email Address *</label>
                  <input
                    className="gs-input"
                    type="email"
                    value={form.email}
                    onChange={update('email')}
                    required
                  />
                </div>

                <div className="gs-field">
                  <label className="gs-label">Phone / WhatsApp *</label>
                  <input
                    className="gs-input"
                    type="tel"
                    value={form.phone}
                    onChange={update('phone')}
                    required
                  />
                </div>

                <div className="gs-field">
                  <label className="gs-label">College / University</label>
                  <input
                    className="gs-input"
                    type="text"
                    value={form.college}
                    onChange={update('college')}
                  />
                </div>

                <div className="gs-field">
                  <label className="gs-label">Year of Study</label>
                  <GlassSelect
                    value={form.yearOfStudy}
                    onChange={(val) =>
                      setForm((prev) => ({ ...prev, yearOfStudy: val }))
                    }
                    placeholder="Select year"
                    options={[
                      { value: '1st Year', label: '1st Year' },
                      { value: '2nd Year', label: '2nd Year' },
                      { value: '3rd Year', label: '3rd Year' },
                      { value: '4th Year', label: '4th Year' },
                      { value: 'Graduate', label: 'Graduate / Working' },
                    ]}
                  />
                </div>

                <div className="gs-field">
                  <label className="gs-label">Coding Experience</label>
                  <GlassSelect
                    value={form.experience}
                    onChange={(val) =>
                      setForm((prev) => ({ ...prev, experience: val }))
                    }
                    placeholder="Select experience"
                    options={[
                      { value: 'Beginner', label: 'Beginner' },
                      { value: 'Intermediate', label: 'Intermediate' },
                      { value: 'Advanced', label: 'Advanced' },
                    ]}
                  />
                </div>

                <div className="gs-field gs-field--full">
                  <label className="gs-label">Department / Course</label>
                  <input
                    className="gs-input"
                    type="text"
                    value={form.department}
                    onChange={update('department')}
                  />
                </div>

                <div className="gs-field gs-field--full">
                  <label className="gs-label">
                    What do you want to build with AI? (Optional)
                  </label>
                  <textarea
                    className="gs-textarea"
                    value={form.aiGoal}
                    onChange={update('aiGoal')}
                  />
                </div>
              </div>

              {error && <p className="gs-error">{error}</p>}

              <button
                type="submit"
                className="gs-submit-btn"
                disabled={submitting}
              >
                {submitting ? 'Downloading...' : 'Download Syllabus'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
