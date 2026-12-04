import './App.css'
import Benefits from './Benefits'
import CarePackages from './CarePackages'
import CommonQuestions from './CommonQuestions'
import CleaningServices from './CleaningServices'
import OurProcess from './OurProcess'
import Vision from './Vision'
import WebsiteNavbar from './WebsiteNavbar'
import Work from './Work'
import heroImage from './assets/hero-cleaning.jpeg'
import cardImage from './assets/cleaning-card.jpeg'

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
          <a className="quote-button" href="#service-types">
            <span>Get a free cleaning quote</span>
            <ArrowIcon />
          </a>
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
    </main>
  )
}

export default App
