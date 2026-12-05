import { useEffect, useRef } from 'react'
import './App.css'
import Benefits from './Benefits'
import CarePackages from './CarePackages'
import CommonQuestions from './CommonQuestions'
import Footer from './Footer'
import CleaningServices from './CleaningServices'
import OurProcess from './OurProcess'
import Vision from './Vision'
import WebsiteNavbar from './WebsiteNavbar'
import Work from './Work'
import heroImage from './assets/hero-cleaning.jpeg'
import cardImage from './assets/cleaning-card.jpeg'
import knowMoreButtonVideo from './assets/know-more-pattern.mp4'
import knowMoreButtonArrow from './assets/know-more-arrow-diagonal.svg'

const serviceTypes = [
  'Residential rooftops',
  'Commercial arrays',
  'Ground-mounted solar',
  'Regular panel care',
]

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? 'arrow-icon arrow-icon--diagonal' : 'arrow-icon'}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path d="M4.5 12h14M12.5 5.5 19 12l-6.5 6.5" />
    </svg>
  )
}

function KnowMoreButton() {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncPlayback = () => {
      if (motionPreference.matches) {
        video.pause()
        return
      }

      video.play().catch((error) => {
        if (error.name !== 'NotAllowedError' && error.name !== 'AbortError') {
          console.error('Unable to play the Know more button animation.', error)
        }
      })
    }

    syncPlayback()
    motionPreference.addEventListener('change', syncPlayback)

    return () => {
      motionPreference.removeEventListener('change', syncPlayback)
      video.pause()
    }
  }, [])

  return (
    <a className="hero-know-more" href="#service-types">
      <video
        ref={videoRef}
        className="hero-know-more__video"
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex="-1"
      >
        <source src={knowMoreButtonVideo} type="video/mp4" />
      </video>
      <span className="hero-know-more__label">Know more</span>
      <span className="hero-know-more__icon" aria-hidden="true">
        <img src={knowMoreButtonArrow} alt="" />
      </span>
    </a>
  )
}

function App() {
  return (
    <main className="page-shell">
      <WebsiteNavbar />
      <section className="home-hero" aria-labelledby="hero-title">
        <img
          className="hero-image"
          src={heroImage}
          alt="A solar technician cleaning rooftop panels"
        />
        <div className="hero-wash" aria-hidden="true" />

        <div className="hero-copy">
          <h1 id="hero-title">
            <span>Clean your panels.</span>
            <br />
            Let the sun work.
          </h1>
          <p>
            Careful solar panel cleaning for homes and
            <br className="desktop-break" /> businesses. Less build-up. More room for
            <br className="desktop-break" /> sunshine.
          </p>
          <KnowMoreButton />
        </div>

        <a className="feature-card" href="#service-types">
          <img
            className="feature-card-image"
            src={cardImage}
            alt="A brush removing dirt from a solar panel"
          />
          <span className="feature-card-caption">
            <span>A clearer kind of care.</span>
            <ArrowIcon diagonal />
          </span>
          <span className="feature-card-detail">// PURIFIED-WATER CLEANING</span>
        </a>

        <footer className="hero-footer" id="service-types">
          <p className="hero-footer-note">
            Thoughtful care for every array.
            <br />
            From your home to your business.
          </p>
          <ul className="service-list">
            {serviceTypes.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </footer>
      </section>
      <Benefits />
      <Work />
      <CleaningServices />
      <Vision />
      <OurProcess />
      <CarePackages />
      <CommonQuestions />
      <Footer />
    </main>
  )
}

export default App
