import Link from "next/link";
import ImageCarousel from "../components/ui/ImageCarousel";
import styles from "./page.module.css";

export default function Home() {
  const carouselImages = [
    {
      src: "/image/dubai1.jpg",
      alt: "Dubai - City of Dreams",
      title: "Welcome to Dubai",
      description: "Experience the city of dreams with our premium travel services"
    },
    {
      src: "/image/dubai2.jpg",
      alt: "Luxury Travel",
      title: "Luxury Travel Services",
      description: "Your trusted partner for visa assistance and travel arrangements"
    },
    {
      src: "/image/dubai3.jpg",
      alt: "Dubai Experiences",
      title: "Explore the Emirates",
      description: "Premium VIP services and unforgettable experiences"
    },
    {
      src: "/image/familj1.jpg",
      alt: "Family Travel",
      title: "Family Travel Solutions",
      description: "Perfect travel packages designed for families"
    },
    {
      src: "/image/dubai4.jpg",
      alt: "Professional Services",
      title: "Expert Guidance",
      description: "Professional assistance with embassy appointments and visa services"
    },
    {
      src: "/image/safari.jpg",
      alt: "Desert Safari",
      title: "Desert Safari Adventure",
      description: "Experience the authentic Arabian desert with our exclusive tours"
    },
    {
      src: "/image/dubai5.jpg",
      alt: "Your Journey Starts Here",
      title: "Your Journey Begins",
      description: "Complete travel solutions tailored to your needs"
    },
    {
      src: "/image/familj2.jpg",
      alt: "Family Vacation",
      title: "Memorable Family Moments",
      description: "Create unforgettable memories with your loved ones"
    },
    {
      src: "/image/flight.jpg",
      alt: "Travel with Confidence",
      title: "Seamless Travel",
      description: "Book your flights with confidence and ease"
    },
    {
      src: "/image/flag.jpg",
      alt: "Visa Services",
      title: "Immigration & Visa Assistance",
      description: "Expert guidance for all your visa and immigration needs"
    },
    {
      src: "/image/familj3.jpg",
      alt: "Family Together",
      title: "Bringing Families Together",
      description: "We help reunite families across borders"
    }
  ];

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Your Trusted Partner for Immigration & Travel Solutions
          </h1>
          <p className={styles.heroDescription}>
            Professional visa assistance, travel arrangements, and embassy appointment support across Dubai, Iran, and Turkey.
          </p>
          <div className={styles.heroButtons}>
            <Link href="/contact" className={styles.primaryButton}>
              Get Started
            </Link>
            <Link href="/visa-services" className={styles.secondaryButton}>
              Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Image Carousel Section */}
      <section className={styles.carouselSection}>
        <div className={styles.container}>
          <ImageCarousel images={carouselImages} autoPlayInterval={8000} />
        </div>
      </section>

      {/* Services Overview */}
      <section className={styles.services}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Our Services</h2>
          <p className={styles.sectionDescription}>
            Comprehensive immigration and travel solutions tailored to your needs
          </p>

          <div className={styles.servicesGrid}>
            {/* Visa Services Card */}
            <div className={styles.serviceCard}>
              <div className={styles.iconWrapper}>
                <svg className={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className={styles.cardTitle}>Visa Services</h3>
              <p className={styles.cardDescription}>
                Expert consultation and assistance for all visa types. We guide you through the entire application process.
              </p>
              <Link href="/visa-services" className={styles.cardLink}>
                Learn More →
              </Link>
            </div>

            {/* Hotel Booking Card */}
            <div className={styles.serviceCard}>
              <div className={styles.iconWrapper}>
                <svg className={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className={styles.cardTitle}>Hotel Booking</h3>
              <p className={styles.cardDescription}>
                Premium hotel reservations worldwide. We find the perfect accommodation that matches your needs and budget.
              </p>
              <Link href="/travel-services" className={styles.cardLink}>
                Learn More →
              </Link>
            </div>

            {/* Rent a Car Card */}
            <div className={styles.serviceCard}>
              <div className={styles.iconWrapper}>
                <svg className={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" />
                </svg>
              </div>
              <h3 className={styles.cardTitle}>Rent a Car</h3>
              <p className={styles.cardDescription}>
                Flexible car rental services with a wide range of vehicles. Travel at your own pace with comfort and convenience.
              </p>
              <Link href="/travel-services" className={styles.cardLink}>
                Learn More →
              </Link>
            </div>

            {/* VIP Service Card */}
            <div className={styles.serviceCard}>
              <div className={styles.iconWrapper}>
                <svg className={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className={styles.cardTitle}>VIP Service</h3>
              <p className={styles.cardDescription}>
                Premium airport pickup and personalized transportation to hotels, hospitals, or any destination you need.
              </p>
              <Link href="/travel-services" className={styles.cardLink}>
                Learn More →
              </Link>
            </div>

            {/* Medical Help Card */}
            <div className={styles.serviceCard}>
              <div className={styles.iconWrapper}>
                <svg className={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-3-3v6" />
                </svg>
              </div>
              <h3 className={styles.cardTitle}>Medical Help</h3>
              <p className={styles.cardDescription}>
                Complete medical travel packages including hospital appointments, accommodation, and transportation coordination.
              </p>
              <Link href="/travel-services" className={styles.cardLink}>
                Learn More →
              </Link>
            </div>

            {/* Embassy Appointments Card */}
            <div className={styles.serviceCard}>
              <div className={styles.iconWrapper}>
                <svg className={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className={styles.cardTitle}>Embassy Appointments</h3>
              <p className={styles.cardDescription}>
                Professional assistance with scheduling and preparing for embassy appointments. We ensure you're fully prepared.
              </p>
              <Link href="/embassy-appointments" className={styles.cardLink}>
                Learn More →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className={styles.whyChooseUs}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Why Choose Arat Travel?</h2>
          <div className={styles.featuresGrid}>
            <div className={styles.feature}>
              <h4 className={styles.featureTitle}>Expert Guidance</h4>
              <p className={styles.featureText}>
                Years of experience in immigration and travel services
              </p>
            </div>
            <div className={styles.feature}>
              <h4 className={styles.featureTitle}>Multi-Location Support</h4>
              <p className={styles.featureText}>
                Offices in Dubai, Iran, and Turkey for your convenience
              </p>
            </div>
            <div className={styles.feature}>
              <h4 className={styles.featureTitle}>24/7 Assistance</h4>
              <p className={styles.featureText}>
                Round-the-clock support for all your travel needs
              </p>
            </div>
            <div className={styles.feature}>
              <h4 className={styles.featureTitle}>Personalized Service</h4>
              <p className={styles.featureText}>
                Tailored solutions designed specifically for you
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Ready to Get Started?</h2>
          <p className={styles.ctaDescription}>
            Contact us today and let us help you with your travel and immigration needs
          </p>
          <Link href="/contact" className={styles.ctaButton}>
            Contact Us Now
          </Link>
        </div>
      </section>
    </div>
  );
}
