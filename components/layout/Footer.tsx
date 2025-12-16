import Link from 'next/link';
import Image from 'next/image';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Company Info */}
          <div className={styles.section}>
            <div className={styles.logoWrapper}>
              <Image
                src="/Logo/ARAT.Travel.png"
                alt="ARAT Travel Logo"
                width={600}
                height={200}
                className={styles.footerLogo}
              />
            </div>
            <p className={styles.description}>
              Your trusted partner for visa assistance, travel arrangements, and embassy appointment support across Dubai, Iran, and Turkey.
            </p>
          </div>

          {/* Quick Links */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Quick Links</h4>
            <ul className={styles.linkList}>
              <li>
                <Link href="/" className={styles.link}>Home</Link>
              </li>
              <li>
                <Link href="/visa-services" className={styles.link}>Visa Services</Link>
              </li>
              <li>
                <Link href="/travel-services" className={styles.link}>Travel Services</Link>
              </li>
              <li>
                <Link href="/embassy-appointments" className={styles.link}>Embassy Appointments</Link>
              </li>
            </ul>
          </div>

          {/* Office Locations */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Our Offices</h4>
            <ul className={styles.contactList}>
              <li className={styles.officeLocation}>
                <div className={styles.officeName}>
                  <svg className={styles.locationIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>Dubai, UAE</span>
                </div>
                <a
                  href="https://maps.google.com/?q=Dubai,UAE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.mapLink}
                >
                  View on Map →
                </a>
              </li>
              <li className={styles.officeLocation}>
                <div className={styles.officeName}>
                  <svg className={styles.locationIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>Tehran, Iran</span>
                </div>
                <a
                  href="https://maps.google.com/?q=Tehran,Iran"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.mapLink}
                >
                  View on Map →
                </a>
              </li>
              <li className={styles.officeLocation}>
                <div className={styles.officeName}>
                  <svg className={styles.locationIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>Istanbul, Turkey</span>
                </div>
                <a
                  href="https://maps.google.com/?q=Istanbul,Turkey"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.mapLink}
                >
                  View on Map →
                </a>
              </li>
            </ul>
          </div>

          {/* Office Hours */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Office Hours</h4>
            <ul className={styles.hoursList}>
              <li>Monday - Friday</li>
              <li>9:00 AM - 6:00 PM</li>
              <li className={styles.weekend}>Saturday - Sunday</li>
              <li className={styles.weekend}>Closed</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {currentYear} ARAT Travel. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
