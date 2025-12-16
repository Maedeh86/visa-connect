'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

export default function VisaServices() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    passportNumber: '',
    nationality: '',
    destinationCountry: '',
    visaType: '',
    travelDate: '',
    returnDate: '',
    purpose: '',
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
      const response = await fetch('/api/visa-request', {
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
          destinationCountry: '',
          visaType: '',
          travelDate: '',
          returnDate: '',
          purpose: '',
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
          <h1 className={styles.heroTitle}>Visa Services</h1>
          <p className={styles.heroDescription}>
            Expert visa consultation and assistance for all your travel needs. We make the visa application process simple and stress-free.
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className={styles.overview}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Our Visa Services</h2>
          <div className={styles.servicesGrid}>
            <div className={styles.serviceItem}>
              <div className={styles.iconWrapper}>
                <svg className={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className={styles.serviceTitle}>Tourist Visas</h3>
              <p className={styles.serviceDescription}>
                Complete assistance with tourist visa applications for leisure travel worldwide.
              </p>
            </div>
            <div className={styles.serviceItem}>
              <div className={styles.iconWrapper}>
                <svg className={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className={styles.serviceTitle}>Business Visas</h3>
              <p className={styles.serviceDescription}>
                Professional support for business visa applications and documentation.
              </p>
            </div>
            <div className={styles.serviceItem}>
              <div className={styles.iconWrapper}>
                <svg className={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className={styles.serviceTitle}>Student Visas</h3>
              <p className={styles.serviceDescription}>
                Comprehensive guidance for student visa applications and requirements.
              </p>
            </div>
            <div className={styles.serviceItem}>
              <div className={styles.iconWrapper}>
                <svg className={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className={styles.serviceTitle}>Work Visas</h3>
              <p className={styles.serviceDescription}>
                Expert assistance with work permit and employment visa applications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Request Form */}
      <section className={styles.requestSection}>
        <div className={styles.container}>
          <div className={styles.formWrapper}>
            <h2 className={styles.formMainTitle}>Submit Your Visa Request</h2>
            <p className={styles.formSubtitle}>
              Fill out the form below and our visa experts will contact you within 24 hours.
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

                {/* Visa Information */}
                <div className={styles.formSection}>
                  <h3 className={styles.formSectionTitle}>Visa Information</h3>

                  <div className={styles.formGroup}>
                    <label htmlFor="destinationCountry" className={styles.label}>
                      Destination Country *
                    </label>
                    <input
                      type="text"
                      id="destinationCountry"
                      name="destinationCountry"
                      value={formData.destinationCountry}
                      onChange={handleChange}
                      required
                      className={styles.input}
                      placeholder="e.g., United States, Canada, etc."
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="visaType" className={styles.label}>
                      Visa Type *
                    </label>
                    <select
                      id="visaType"
                      name="visaType"
                      value={formData.visaType}
                      onChange={handleChange}
                      required
                      className={styles.select}
                    >
                      <option value="">Select visa type</option>
                      <option value="tourist">Tourist Visa</option>
                      <option value="business">Business Visa</option>
                      <option value="student">Student Visa</option>
                      <option value="work">Work Visa</option>
                      <option value="transit">Transit Visa</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="travelDate" className={styles.label}>
                      Planned Travel Date *
                    </label>
                    <input
                      type="date"
                      id="travelDate"
                      name="travelDate"
                      value={formData.travelDate}
                      onChange={handleChange}
                      required
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="returnDate" className={styles.label}>
                      Planned Return Date *
                    </label>
                    <input
                      type="date"
                      id="returnDate"
                      name="returnDate"
                      value={formData.returnDate}
                      onChange={handleChange}
                      required
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="purpose" className={styles.label}>
                      Purpose of Travel *
                    </label>
                    <select
                      id="purpose"
                      name="purpose"
                      value={formData.purpose}
                      onChange={handleChange}
                      required
                      className={styles.select}
                    >
                      <option value="">Select purpose</option>
                      <option value="tourism">Tourism</option>
                      <option value="business">Business Meeting</option>
                      <option value="education">Education</option>
                      <option value="employment">Employment</option>
                      <option value="family">Family Visit</option>
                      <option value="medical">Medical Treatment</option>
                      <option value="other">Other</option>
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
                    placeholder="Please provide any additional details that might be relevant to your visa application..."
                  />
                </div>
              </div>

              {status === 'success' && (
                <div className={styles.successMessage}>
                  Thank you! Your visa request has been submitted successfully. Our team will contact you within 24 hours.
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
                  {status === 'loading' ? 'Submitting...' : 'Submit Visa Request'}
                </button>
                <Link href="/contact" className={styles.contactLink}>
                  Or contact us directly
                </Link>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className={styles.whyChoose}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Why Choose Our Visa Services?</h2>
          <div className={styles.benefitsGrid}>
            <div className={styles.benefit}>
              <h4 className={styles.benefitTitle}>Expert Consultation</h4>
              <p className={styles.benefitText}>
                Our experienced visa consultants guide you through every step
              </p>
            </div>
            <div className={styles.benefit}>
              <h4 className={styles.benefitTitle}>Document Verification</h4>
              <p className={styles.benefitText}>
                We review and verify all your documents before submission
              </p>
            </div>
            <div className={styles.benefit}>
              <h4 className={styles.benefitTitle}>Application Support</h4>
              <p className={styles.benefitText}>
                Complete assistance with form filling and submission
              </p>
            </div>
            <div className={styles.benefit}>
              <h4 className={styles.benefitTitle}>Fast Processing</h4>
              <p className={styles.benefitText}>
                We ensure your application is processed as quickly as possible
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
