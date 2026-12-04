import { useState } from 'react'
import './CleaningServices.css'
import servicePhoto from './assets/cleaning-card.jpeg'

const services = [
  {
    name: 'Home panel cleaning',
    heading: ['Clean panels.', 'Carefully done.'],
    description:
      'A gentle surface clean for your existing rooftop panels. We assess access and soiling, then use purified water and suitable soft-brush equipment.',
    details: [
      'Access and surface check',
      'Suitable soft-brush cleaning',
      'Final rinse and photo update',
    ],
  },
  {
    name: 'Commercial cleaning',
    heading: ['Cleaning for commercial arrays.', 'Planned around your site.'],
    description:
      'We assess your panels, access and site conditions before recommending a suitable cleaning approach.',
    details: [
      'Site access and surface check',
      'Suitable soft-brush cleaning',
      'Final rinse and photo update',
    ],
  },
  {
    name: 'Bird mess removal',
    heading: ['Bird mess,', 'carefully removed.'],
    description:
      'Targeted surface cleaning for stubborn bird mess, using suitable soft-brush equipment and a purified-water rinse.',
    details: [
      'Affected panels assessed',
      'Targeted soft-brush cleaning',
      'Final rinse and photo update',
    ],
  },
  {
    name: 'Regular cleaning plans',
    heading: ['Routine care,', 'made simple.'],
    description:
      'Set up a cleaning schedule that suits your panels, site conditions and preferred visit frequency.',
    details: [
      'Cleaning schedule tailored to you',
      'Visits planned around your needs',
      'Photo update after each visit',
    ],
  },
  {
    name: 'Ground-mounted arrays',
    heading: ['Ground-mounted panels.', 'A careful clean.'],
    description:
      'We assess the array layout and surrounding access before choosing an appropriate cleaning method.',
    details: [
      'Array and access check',
      'Suitable soft-brush cleaning',
      'Final rinse and photo update',
    ],
  },
  {
    name: 'Visual care checks',
    heading: ['A clearer view.', 'Visual care checks.'],
    description:
      "A visual check helps identify surface build-up, and lets us share what we've observed after the visit.",
    details: [
      'Panels visually checked',
      'Findings clearly shared',
      'Photo update after the visit',
    ],
  },
]

function CleaningServices() {
  const [selectedService, setSelectedService] = useState(0)
  const service = services[selectedService]

  return (
    <section
      className="cleaning-services"
      id="cleaning-services"
      aria-labelledby="cleaning-services-title"
    >
      <div className="cleaning-services-surface">
        <header className="cleaning-services-header">
          <div>
            <p className="cleaning-services-eyebrow">CAPABILITIES</p>
            <h2 className="cleaning-services-title" id="cleaning-services-title">
              <span>A cleaner array.</span>
              <span>A considered approach.</span>
            </h2>
          </div>
          <p className="cleaning-services-intro">
            From one rooftop to a larger site, we tailor the clean to your
            panels, access and environment.
          </p>
        </header>

        <div className="service-browser">
          <div
            className="service-selector"
            role="group"
            aria-label="Cleaning services"
          >
            {services.map(({ name }, index) => (
              <button
                aria-pressed={selectedService === index}
                className="service-option"
                key={name}
                onClick={() => setSelectedService(index)}
                type="button"
              >
                <span className="service-option-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="service-option-title">{name}</span>
              </button>
            ))}
          </div>

          <img
            className="service-photo"
            src={servicePhoto}
            alt="A technician cleaning rooftop solar panels with a soft brush"
          />

          <div className="service-detail" aria-live="polite">
            <p className="service-detail-count">
              {String(selectedService + 1).padStart(2, '0')} / 06
            </p>
            <h3 className="service-detail-title">
              {service.heading.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h3>
            <p className="service-detail-description">{service.description}</p>
            <ul className="service-detail-list">
              {service.details.map((detail) => (
                <li key={detail}>
                  <span aria-hidden="true">✓</span>
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CleaningServices
