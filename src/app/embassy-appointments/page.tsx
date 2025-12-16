'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

export default function EmbassyAppointments() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    passportNumber: '',
    nationality: '',
    embassy: '',
    appointmentType: '',
    preferredDate: '',
    alternateDate: '',
    urgency: '',
    documentsPrepared: '',
    additionalInfo: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/embassy-request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          passportNumber: '',
          nationality: '',
          embassy: '',
          appointmentType: '',
          preferredDate: '',
          alternateDate: '',
          urgency: '',
          documentsPrepared: '',
          additionalInfo: '',
        });
      } else {
        const data = await response.json();
        setStatus('error');
        setErrorMessage(data.error || 'Failed to submit request. Please try again.');
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage('Failed to submit request. Please try again.');
    }
  };

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Embassy Appointment Services</h1>
          <p className={styles.heroDescription}>
            Professional assistance with scheduling and preparing for embassy appointments. We ensure you're fully prepared for a successful application.
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className={styles.overview}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>How We Help You</h2>
          <div className={styles.servicesGrid}>
            <div className={styles.serviceItem}>
              <h3 className={styles.serviceTitle}>Appointment Booking</h3>
              <p className={styles.serviceDescription}>
                We schedule your embassy appointments at your preferred date and time.
              </p>
            </div>
            <div className={styles.serviceItem}>
              <h3 className={styles.serviceTitle}>Document Verification</h3>
              <p className={styles.serviceDescription}>
                Complete review of all required documents before your appointment.
              </p>
            </div>
            <div className={styles.serviceItem}>
              <h3 className={styles.serviceTitle}>Interview Preparation</h3>
              <p className={styles.serviceDescription}>
                Guidance and tips to help you succeed in your embassy interview.
              </p>
            </div>
            <div className={styles.serviceItem}>
              <h3 className={styles.serviceTitle}>Follow-up Support</h3>
              <p className={styles.serviceDescription}>
                Continued assistance after your appointment until visa approval.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Request Form */}
      <section className={styles.requestSection}>
        <div className={styles.container}>
          <div className={styles.formWrapper}>
            <h2 className={styles.formMainTitle}>Book Your Embassy Appointment</h2>
            <p className={styles.formSubtitle}>
              Fill out the form below and our team will contact you within 24 hours to confirm your appointment.
            </p>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGrid}>
                {/* Personal Information */}
                <div className={styles.formSection}>
                  <h3 className={styles.formSectionTitle}>Personal Information</h3>

                  <div className={styles.formGroup}>
                    <label htmlFor="fullName" className={styles.label}>
                      Full Name (as per passport) *
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      className={styles.input}
                      placeholder="John Doe"
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="email" className={styles.label}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className={styles.input}
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="phone" className={styles.label}>
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className={styles.input}
                      placeholder="+971 50 123 4567"
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="passportNumber" className={styles.label}>
                      Passport Number *
                    </label>
                    <input
                      type="text"
                      id="passportNumber"
                      name="passportNumber"
                      value={formData.passportNumber}
                      onChange={handleChange}
                      required
                      className={styles.input}
                      placeholder="AB1234567"
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="nationality" className={styles.label}>
                      Nationality *
                    </label>
                    <input
                      type="text"
                      id="nationality"
                      name="nationality"
                      value={formData.nationality}
                      onChange={handleChange}
                      required
                      className={styles.input}
                      placeholder="e.g., Iranian, Turkish, etc."
                    />
                  </div>
                </div>

                {/* Appointment Details */}
                <div className={styles.formSection}>
                  <h3 className={styles.formSectionTitle}>Appointment Details</h3>

                  <div className={styles.formGroup}>
                    <label htmlFor="embassy" className={styles.label}>
                      Embassy/Consulate *
                    </label>
                    <select
                      id="embassy"
                      name="embassy"
                      value={formData.embassy}
                      onChange={handleChange}
                      required
                      className={styles.select}
                    >
                      <option value="">Select embassy</option>
                      <option value="us-dubai">US Embassy - Dubai</option>
                      <option value="uk-dubai">UK Embassy - Dubai</option>
                      <option value="canada-dubai">Canadian Embassy - Dubai</option>
                      <option value="schengen-dubai">Schengen Visa Center - Dubai</option>
                      <option value="australia-dubai">Australian Embassy - Dubai</option>
                      <option value="us-tehran">US Embassy - Tehran</option>
                      <option value="uk-tehran">UK Embassy - Tehran</option>
                      <option value="canada-tehran">Canadian Embassy - Tehran</option>
                      <option value="us-istanbul">US Embassy - Istanbul</option>
                      <option value="uk-istanbul">UK Embassy - Istanbul</option>
                      <option value="other">Other (specify in notes)</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="appointmentType" className={styles.label}>
                      Appointment Type *
                    </label>
                    <select
                      id="appointmentType"
                      name="appointmentType"
                      value={formData.appointmentType}
                      onChange={handleChange}
                      required
                      className={styles.select}
                    >
                      <option value="">Select type</option>
                      <option value="visa-interview">Visa Interview</option>
                      <option value="document-submission">Document Submission</option>
                      <option value="biometrics">Biometrics Collection</option>
                      <option value="passport-renewal">Passport Renewal</option>
                      <option value="consular-services">Consular Services</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="preferredDate" className={styles.label}>
                      Preferred Appointment Date *
                    </label>
                    <input
                      type="date"
                      id="preferredDate"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      required
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="alternateDate" className={styles.label}>
                      Alternate Date (Optional)
                    </label>
                    <input
                      type="date"
                      id="alternateDate"
                      name="alternateDate"
                      value={formData.alternateDate}
                      onChange={handleChange}
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="urgency" className={styles.label}>
                      Urgency Level *
                    </label>
                    <select
                      id="urgency"
                      name="urgency"
                      value={formData.urgency}
                      onChange={handleChange}
                      required
                      className={styles.select}
                    >
                      <option value="">Select urgency</option>
                      <option value="standard">Standard (2-4 weeks)</option>
                      <option value="urgent">Urgent (1 week)</option>
                      <option value="emergency">Emergency (2-3 days)</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="documentsPrepared" className={styles.label}>
                      Are your documents ready? *
                    </label>
                    <select
                      id="documentsPrepared"
                      name="documentsPrepared"
                      value={formData.documentsPrepared}
                      onChange={handleChange}
                      required
                      className={styles.select}
                    >
                      <option value="">Select option</option>
                      <option value="yes">Yes, all documents are ready</option>
                      <option value="partial">Some documents are ready</option>
                      <option value="no">No, I need help preparing documents</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              <div className={styles.fullWidth}>
                <div className={styles.formGroup}>
                  <label htmlFor="additionalInfo" className={styles.label}>
                    Additional Information
                  </label>
                  <textarea
                    id="additionalInfo"
                    name="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={handleChange}
                    rows={5}
                    className={styles.textarea}
                    placeholder="Please provide any additional details about your appointment requirements, special circumstances, or questions..."
                  />
                </div>
              </div>

              {status === 'success' && (
                <div className={styles.successMessage}>
                  Thank you! Your embassy appointment request has been submitted successfully. Our team will contact you within 24 hours to confirm the details.
                </div>
              )}

              {status === 'error' && (
                <div className={styles.errorMessage}>
                  {errorMessage}
                </div>
              )}

              <div className={styles.formActions}>
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className={styles.submitButton}
                >
                  {status === 'loading' ? 'Submitting...' : 'Book Appointment'}
                </button>
                <Link href="/contact" className={styles.contactLink}>
                  Or contact us directly
                </Link>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Important Notes */}
      <section className={styles.notesSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Important Notes</h2>
          <div className={styles.notesList}>
            <div className={styles.noteItem}>
              <svg className={styles.noteIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h4 className={styles.noteTitle}>Booking Confirmation</h4>
                <p className={styles.noteText}>
                  Appointments are subject to embassy availability. We will confirm your exact date and time within 24 hours.
                </p>
              </div>
            </div>
            <div className={styles.noteItem}>
              <svg className={styles.noteIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <div>
                <h4 className={styles.noteTitle}>Required Documents</h4>
                <p className={styles.noteText}>
                  We will send you a complete checklist of required documents after booking confirmation.
                </p>
              </div>
            </div>
            <div className={styles.noteItem}>
              <svg className={styles.noteIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h4 className={styles.noteTitle}>Arrive Early</h4>
                <p className={styles.noteText}>
                  Please arrive at least 15 minutes before your scheduled appointment time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
