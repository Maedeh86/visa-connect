'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

export default function TravelServices() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    serviceType: '',
    // Hotel Booking
    destination: '',
    checkIn: '',
    checkOut: '',
    guests: '',
    // Car Rental
    pickupLocation: '',
    dropoffLocation: '',
    rentalStartDate: '',
    rentalEndDate: '',
    carType: '',
    // VIP Service
    pickupPoint: '',
    dropoffPoint: '',
    serviceDate: '',
    serviceTime: '',
    passengers: '',
    // Medical Help
    medicalService: '',
    hospitalName: '',
    appointmentDate: '',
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
      const response = await fetch('/api/travel-request', {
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
          serviceType: '',
          destination: '',
          checkIn: '',
          checkOut: '',
          guests: '',
          pickupLocation: '',
          dropoffLocation: '',
          rentalStartDate: '',
          rentalEndDate: '',
          carType: '',
          pickupPoint: '',
          dropoffPoint: '',
          serviceDate: '',
          serviceTime: '',
          passengers: '',
          medicalService: '',
          hospitalName: '',
          appointmentDate: '',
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
          <h1 className={styles.heroTitle}>Travel Services</h1>
          <p className={styles.heroDescription}>
            Complete travel solutions including hotel booking, car rental, VIP services, and medical travel assistance.
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className={styles.overview}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Our Travel Services</h2>
          <div className={styles.servicesGrid}>
            <div className={styles.serviceItem}>
              <div className={styles.iconWrapper}>
                <svg className={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className={styles.serviceTitle}>Hotel Booking</h3>
              <p className={styles.serviceDescription}>
                Premium hotel reservations worldwide with the best rates and locations.
              </p>
            </div>
            <div className={styles.serviceItem}>
              <div className={styles.iconWrapper}>
                <svg className={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" />
                </svg>
              </div>
              <h3 className={styles.serviceTitle}>Rent a Car</h3>
              <p className={styles.serviceDescription}>
                Flexible car rental services with a wide range of vehicles for your comfort.
              </p>
            </div>
            <div className={styles.serviceItem}>
              <div className={styles.iconWrapper}>
                <svg className={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className={styles.serviceTitle}>VIP Service</h3>
              <p className={styles.serviceDescription}>
                Luxury airport pickup and personalized transportation to any destination.
              </p>
            </div>
            <div className={styles.serviceItem}>
              <div className={styles.iconWrapper}>
                <svg className={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-3-3v6" />
                </svg>
              </div>
              <h3 className={styles.serviceTitle}>Medical Help</h3>
              <p className={styles.serviceDescription}>
                Complete medical travel packages with hospital coordination and accommodation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Request Form */}
      <section className={styles.requestSection}>
        <div className={styles.container}>
          <div className={styles.formWrapper}>
            <h2 className={styles.formMainTitle}>Submit Your Travel Request</h2>
            <p className={styles.formSubtitle}>
              Fill out the form below and our team will contact you within 24 hours.
            </p>

            <form onSubmit={handleSubmit} className={styles.form}>
              {/* Personal Information */}
              <div className={styles.formSection}>
                <h3 className={styles.formSectionTitle}>Personal Information</h3>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="fullName" className={styles.label}>
                      Full Name *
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
                </div>
              </div>

              {/* Service Selection */}
              <div className={styles.formSection}>
                <h3 className={styles.formSectionTitle}>Select Service</h3>
                <div className={styles.formGroup}>
                  <label htmlFor="serviceType" className={styles.label}>
                    Service Type *
                  </label>
                  <select
                    id="serviceType"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    required
                    className={styles.select}
                  >
                    <option value="">Select a service</option>
                    <option value="hotel">Hotel Booking</option>
                    <option value="car">Rent a Car</option>
                    <option value="vip">VIP Service (Airport Pickup)</option>
                    <option value="medical">Medical Help</option>
                  </select>
                </div>
              </div>

              {/* Hotel Booking Fields */}
              {formData.serviceType === 'hotel' && (
                <div className={styles.formSection}>
                  <h3 className={styles.formSectionTitle}>Hotel Booking Details</h3>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="destination" className={styles.label}>
                        Destination *
                      </label>
                      <input
                        type="text"
                        id="destination"
                        name="destination"
                        value={formData.destination}
                        onChange={handleChange}
                        required
                        className={styles.input}
                        placeholder="e.g., Dubai, Istanbul"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="checkIn" className={styles.label}>
                        Check-in Date *
                      </label>
                      <input
                        type="date"
                        id="checkIn"
                        name="checkIn"
                        value={formData.checkIn}
                        onChange={handleChange}
                        required
                        className={styles.input}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="checkOut" className={styles.label}>
                        Check-out Date *
                      </label>
                      <input
                        type="date"
                        id="checkOut"
                        name="checkOut"
                        value={formData.checkOut}
                        onChange={handleChange}
                        required
                        className={styles.input}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="guests" className={styles.label}>
                        Number of Guests *
                      </label>
                      <input
                        type="number"
                        id="guests"
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        required
                        min="1"
                        className={styles.input}
                        placeholder="2"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Car Rental Fields */}
              {formData.serviceType === 'car' && (
                <div className={styles.formSection}>
                  <h3 className={styles.formSectionTitle}>Car Rental Details</h3>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="pickupLocation" className={styles.label}>
                        Pickup Location *
                      </label>
                      <input
                        type="text"
                        id="pickupLocation"
                        name="pickupLocation"
                        value={formData.pickupLocation}
                        onChange={handleChange}
                        required
                        className={styles.input}
                        placeholder="Airport, Hotel, etc."
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="dropoffLocation" className={styles.label}>
                        Drop-off Location *
                      </label>
                      <input
                        type="text"
                        id="dropoffLocation"
                        name="dropoffLocation"
                        value={formData.dropoffLocation}
                        onChange={handleChange}
                        required
                        className={styles.input}
                        placeholder="Airport, Hotel, etc."
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="rentalStartDate" className={styles.label}>
                        Start Date *
                      </label>
                      <input
                        type="date"
                        id="rentalStartDate"
                        name="rentalStartDate"
                        value={formData.rentalStartDate}
                        onChange={handleChange}
                        required
                        className={styles.input}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="rentalEndDate" className={styles.label}>
                        End Date *
                      </label>
                      <input
                        type="date"
                        id="rentalEndDate"
                        name="rentalEndDate"
                        value={formData.rentalEndDate}
                        onChange={handleChange}
                        required
                        className={styles.input}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="carType" className={styles.label}>
                        Car Type *
                      </label>
                      <select
                        id="carType"
                        name="carType"
                        value={formData.carType}
                        onChange={handleChange}
                        required
                        className={styles.select}
                      >
                        <option value="">Select car type</option>
                        <option value="economy">Economy</option>
                        <option value="compact">Compact</option>
                        <option value="midsize">Midsize</option>
                        <option value="suv">SUV</option>
                        <option value="luxury">Luxury</option>
                        <option value="van">Van</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* VIP Service Fields */}
              {formData.serviceType === 'vip' && (
                <div className={styles.formSection}>
                  <h3 className={styles.formSectionTitle}>VIP Service Details</h3>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="pickupPoint" className={styles.label}>
                        Pickup Point *
                      </label>
                      <input
                        type="text"
                        id="pickupPoint"
                        name="pickupPoint"
                        value={formData.pickupPoint}
                        onChange={handleChange}
                        required
                        className={styles.input}
                        placeholder="Airport, Hotel, etc."
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="dropoffPoint" className={styles.label}>
                        Drop-off Point *
                      </label>
                      <input
                        type="text"
                        id="dropoffPoint"
                        name="dropoffPoint"
                        value={formData.dropoffPoint}
                        onChange={handleChange}
                        required
                        className={styles.input}
                        placeholder="Hotel, Hospital, etc."
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="serviceDate" className={styles.label}>
                        Service Date *
                      </label>
                      <input
                        type="date"
                        id="serviceDate"
                        name="serviceDate"
                        value={formData.serviceDate}
                        onChange={handleChange}
                        required
                        className={styles.input}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="serviceTime" className={styles.label}>
                        Service Time *
                      </label>
                      <input
                        type="time"
                        id="serviceTime"
                        name="serviceTime"
                        value={formData.serviceTime}
                        onChange={handleChange}
                        required
                        className={styles.input}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="passengers" className={styles.label}>
                        Number of Passengers *
                      </label>
                      <input
                        type="number"
                        id="passengers"
                        name="passengers"
                        value={formData.passengers}
                        onChange={handleChange}
                        required
                        min="1"
                        className={styles.input}
                        placeholder="2"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Medical Help Fields */}
              {formData.serviceType === 'medical' && (
                <div className={styles.formSection}>
                  <h3 className={styles.formSectionTitle}>Medical Help Details</h3>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="medicalService" className={styles.label}>
                        Medical Service Required *
                      </label>
                      <select
                        id="medicalService"
                        name="medicalService"
                        value={formData.medicalService}
                        onChange={handleChange}
                        required
                        className={styles.select}
                      >
                        <option value="">Select service</option>
                        <option value="consultation">Medical Consultation</option>
                        <option value="treatment">Treatment Package</option>
                        <option value="surgery">Surgery Package</option>
                        <option value="checkup">Health Checkup</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="destination" className={styles.label}>
                        Destination City *
                      </label>
                      <input
                        type="text"
                        id="destination"
                        name="destination"
                        value={formData.destination}
                        onChange={handleChange}
                        required
                        className={styles.input}
                        placeholder="e.g., Dubai, Istanbul"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="hospitalName" className={styles.label}>
                        Preferred Hospital (Optional)
                      </label>
                      <input
                        type="text"
                        id="hospitalName"
                        name="hospitalName"
                        value={formData.hospitalName}
                        onChange={handleChange}
                        className={styles.input}
                        placeholder="Hospital name"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="appointmentDate" className={styles.label}>
                        Preferred Appointment Date *
                      </label>
                      <input
                        type="date"
                        id="appointmentDate"
                        name="appointmentDate"
                        value={formData.appointmentDate}
                        onChange={handleChange}
                        required
                        className={styles.input}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Additional Information */}
              <div className={styles.formSection}>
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
                    placeholder="Please provide any additional details..."
                  />
                </div>
              </div>

              {status === 'success' && (
                <div className={styles.successMessage}>
                  Thank you! Your travel request has been submitted successfully. Our team will contact you within 24 hours.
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
                  {status === 'loading' ? 'Submitting...' : 'Submit Travel Request'}
                </button>
                <Link href="/contact" className={styles.contactLink}>
                  Or contact us directly
                </Link>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
