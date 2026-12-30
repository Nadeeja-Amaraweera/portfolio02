import React, { useRef, useState } from 'react';
import { Effect } from '@animate-ui/react/primitives/effects/effect';

const WEB3FORMS_ACCESS_KEY = '97b5f21f-ca8d-4940-b760-9c779ed7c48a';

const SERVICE_OPTIONS = [
  'Mobile App',
  'Database Design',
  'Web Application',
  'Backend',
  'Frontend',
  'Full Stack Development',
  'Maintenance',
];

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function Contact() {
  const formRef = useRef(null);
  const toastTimerRef = useRef(null);

  const [values, setValues] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [selectedServices, setSelectedServices] = useState([]);
  const [errors, setErrors] = useState({});
  const [touchedSuccess, setTouchedSuccess] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, type: '', message: '' });

  const showToast = (type, message) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ show: true, type, message });
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 5000);
  };

  const validateField = (field, rawValue) => {
    const val = rawValue.trim();
    if (field === 'name') {
      if (!val) return 'Please enter your name';
      if (val.length < 2) return 'Name must be at least 2 characters';
    }
    if (field === 'email') {
      if (!val) return 'Please enter your email address';
      if (!isValidEmail(val)) return 'Please enter a valid email address';
    }
    if (field === 'subject') {
      if (!val) return 'Please enter a subject';
      if (val.length < 3) return 'Subject must be at least 3 characters';
    }
    if (field === 'message') {
      if (!val) return 'Please enter your message';
      if (val.length < 10) return 'Message must be at least 10 characters';
    }
    return '';
  };

  const runFieldValidation = (field, rawValue) => {
    const msg = validateField(field, rawValue);
    setErrors((prev) => ({ ...prev, [field]: msg }));
    setTouchedSuccess((prev) => ({ ...prev, [field]: !msg }));
    return !msg;
  };

  const handleChange = (field) => (e) => {
    const nextVal = e.target.value;
    setValues((prev) => ({ ...prev, [field]: nextVal }));
    if (errors[field]) {
      runFieldValidation(field, nextVal);
    }
  };

  const handleBlur = (field) => () => {
    runFieldValidation(field, values[field]);
  };

  const toggleService = (service) => {
    setSelectedServices((prev) => {
      const next = prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service];
      if (next.length > 0) {
        setErrors((e) => ({ ...e, services: '' }));
      }
      return next;
    });
  };

  const getInputClass = (field) => {
    if (errors[field]) return 'input-error';
    if (touchedSuccess[field]) return 'input-success';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isNameOk = runFieldValidation('name', values.name);
    const isEmailOk = runFieldValidation('email', values.email);
    const isSubjectOk = runFieldValidation('subject', values.subject);
    const isMessageOk = runFieldValidation('message', values.message);
    const isServicesOk = selectedServices.length > 0;

    if (!isServicesOk) {
      setErrors((prev) => ({
        ...prev,
        services: 'Please select at least one service',
      }));
    } else {
      setErrors((prev) => ({ ...prev, services: '' }));
    }

    if (!isNameOk || !isEmailOk || !isSubjectOk || !isMessageOk || !isServicesOk) {
      setTimeout(() => {
        const firstError = formRef.current?.querySelector(
          '.input-error, .field-error.show'
        );
        if (firstError) {
          firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 0);
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append('access_key', WEB3FORMS_ACCESS_KEY);
    formData.append('name', values.name.trim());
    formData.append('email', values.email.trim());
    formData.append('subject', values.subject.trim());
    formData.append('message', values.message.trim());
    formData.append('services', selectedServices.join(', '));
    formData.append('from_name', 'Portfolio Contact Form');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const result = await response.json();

      if (result.success) {
        showToast(
          'success',
          "Message sent successfully! I'll get back to you soon."
        );
        setValues({ name: '', email: '', subject: '', message: '' });
        setSelectedServices([]);
        setErrors({});
        setTouchedSuccess({});
      } else {
        throw new Error(result.message || 'Submission failed');
      }
    } catch (error) {
      console.error('Web3Forms Error:', error);
      showToast('error', 'Failed to send message. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact">
      <Effect inView inViewOnce fade blur slide zoom>
        <div className="contact-header">
          <div className="section-label">Contact</div>
          <h2>
            Let&apos;s Create Something
            <br />
            <span className="italic">Amazing Together</span>
          </h2>
        </div>
      </Effect>
      <Effect inView inViewOnce fade blur slide zoom delay={100}>
        <form id="contactForm" ref={formRef} onSubmit={handleSubmit} noValidate>
        <div className="contact-form">
          <div className="form-field">
            <label htmlFor="contactName">Name *</label>
            <input
              type="text"
              id="contactName"
              name="from_name"
              placeholder="Your full name"
              autoComplete="name"
              value={values.name}
              onChange={handleChange('name')}
              onBlur={handleBlur('name')}
              className={getInputClass('name')}
            />
            <span
              className={`field-error${errors.name ? ' show' : ''}`}
              id="nameError"
            >
              {errors.name || ''}
            </span>
          </div>
          <div className="form-field">
            <label htmlFor="contactEmail">Email *</label>
            <input
              type="email"
              id="contactEmail"
              name="from_email"
              placeholder="your@email.com"
              autoComplete="email"
              value={values.email}
              onChange={handleChange('email')}
              onBlur={handleBlur('email')}
              className={getInputClass('email')}
            />
            <span
              className={`field-error${errors.email ? ' show' : ''}`}
              id="emailError"
            >
              {errors.email || ''}
            </span>
          </div>
          <div className="form-field">
            <label htmlFor="contactSubject">Subject *</label>
            <input
              type="text"
              id="contactSubject"
              name="subject"
              placeholder="Project subject"
              value={values.subject}
              onChange={handleChange('subject')}
              onBlur={handleBlur('subject')}
              className={getInputClass('subject')}
            />
            <span
              className={`field-error${errors.subject ? ' show' : ''}`}
              id="subjectError"
            >
              {errors.subject || ''}
            </span>
          </div>
          <div className="form-field contact-form-full">
            <label htmlFor="contactMessage">Your Message *</label>
            <textarea
              id="contactMessage"
              name="message"
              placeholder="Tell me about your project..."
              value={values.message}
              onChange={handleChange('message')}
              onBlur={handleBlur('message')}
              className={getInputClass('message')}
            ></textarea>
            <span
              className={`field-error${errors.message ? ' show' : ''}`}
              id="messageError"
            >
              {errors.message || ''}
            </span>
          </div>
        </div>
        <div className="form-services-wrapper">
          <label className="services-label">Select Services *</label>
          <div className="form-services" id="servicesGroup">
            {SERVICE_OPTIONS.map((service) => (
              <button
                key={service}
                type="button"
                className={`service-tag${
                  selectedServices.includes(service) ? ' active' : ''
                }`}
                data-service={service}
                onClick={() => toggleService(service)}
              >
                {service}
              </button>
            ))}
          </div>
          <span
            className={`field-error${errors.services ? ' show' : ''}`}
            id="servicesError"
          >
            {errors.services || ''}
          </span>
        </div>
        <button
          type="submit"
          className={`submit-btn${loading ? ' loading' : ''}`}
          id="submitBtn"
        >
          <span className="btn-text">Send It</span>
          <span className="btn-loader" id="btnLoader"></span>
        </button>
      </form>
      </Effect>

      {/* Success / Error toast */}
      <div
        className={`toast${toast.type ? ` ${toast.type}` : ''}${
          toast.show ? ' show' : ''
        }`}
        id="formToast"
      >
        <span className="toast-icon" id="toastIcon">
          {toast.type === 'success' ? '✓' : toast.type === 'error' ? '✕' : ''}
        </span>
        <span className="toast-msg" id="toastMsg">
          {toast.message}
        </span>
      </div>
    </section>
  );
}
