'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useCallback } from 'react';
import styles from './Header.module.css';

// Languages array outside component for better performance
const languages = [
  { code: 'EN', name: 'English', flag: '🇬🇧', dir: 'ltr' },
  { code: 'FA', name: 'فارسی', flag: '🇮🇷', dir: 'rtl' },
  { code: 'AR', name: 'العربية', flag: '🇦🇪', dir: 'rtl' },
];

// Helper function to get initial language
const getInitialLanguage = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('language') || 'EN';
  }
  return 'EN';
};

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState(getInitialLanguage);

  // Define applyLanguageSettings with useCallback
  const applyLanguageSettings = useCallback((langCode: string) => {
    if (typeof window === 'undefined') return;
    
    const language = languages.find(l => l.code === langCode);
    if (language) {
      // Set text direction
      document.documentElement.dir = language.dir;
      document.documentElement.lang = langCode.toLowerCase();
    }
  }, []);

  // Apply language settings on mount and when language changes
  useEffect(() => {
    applyLanguageSettings(currentLanguage);
  }, [applyLanguageSettings, currentLanguage]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLanguageChange = (langCode: string) => {
    setCurrentLanguage(langCode);
    
    if (typeof window !== 'undefined') {
      localStorage.setItem('language', langCode);
    }
    
    applyLanguageSettings(langCode);

    // Show notification
    const langName = languages.find(l => l.code === langCode)?.name;
    alert(`Language changed to ${langName}\n\n⚠️ Note: Full translation coming soon!\nFull translations will be added in the next update.`);
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo */}
        <Link href="/" className={styles.logoLink}>
          <Image
            src="/Logo/ARAT.Travel.png"
            alt="ARAT Travel Logo"
            width={280}
            height={90}
            priority
            className={styles.logo}
          />
        </Link>

        {/* Desktop Navigation & Language Switcher */}
        <div className={styles.navWrapper}>
          <nav className={styles.nav}>
            <Link href="/" className={styles.navLink}>
              Home
            </Link>
            <Link href="/visa-services" className={styles.navLink}>
              Visa Services
            </Link>
            <Link href="/travel-services" className={styles.navLink}>
              Travel Services
            </Link>
            <Link href="/embassy-appointments" className={styles.navLink}>
              Embassy Appointments
            </Link>
            <Link href="/contact" className={styles.navLink}>
              Contact
            </Link>
          </nav>

          {/* Language Switcher */}
          <div className={styles.languageSwitcher}>
            <button className={styles.currentLang}>
              <span className={styles.langFlag}>
                {languages.find(l => l.code === currentLanguage)?.flag}
              </span>
              <span className={styles.langCode}>{currentLanguage}</span>
              <svg className={styles.chevron} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div className={styles.langDropdown}>
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang.code)}
                  className={`${styles.langOption} ${currentLanguage === lang.code ? styles.active : ''}`}
                >
                  <span className={styles.langFlag}>{lang.flag}</span>
                  <span className={styles.langName}>{lang.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={styles.menuButton}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className={`${styles.menuIcon} ${isMenuOpen ? styles.open : ''}`}></span>
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className={styles.mobileNav}>
          <Link href="/" className={styles.mobileNavLink} onClick={toggleMenu}>
            Home
          </Link>
          <Link href="/visa-services" className={styles.mobileNavLink} onClick={toggleMenu}>
            Visa Services
          </Link>
          <Link href="/travel-services" className={styles.mobileNavLink} onClick={toggleMenu}>
            Travel Services
          </Link>
          <Link href="/embassy-appointments" className={styles.mobileNavLink} onClick={toggleMenu}>
            Embassy Appointments
          </Link>
          <Link href="/contact" className={styles.mobileNavLink} onClick={toggleMenu}>
            Contact
          </Link>
        </div>
      )}
    </header>
  );
}