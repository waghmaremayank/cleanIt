import './Vision.css'
import cleaningCrewImage from './assets/vision-cleaning-crew.jpeg'

function Vision() {
  return (
    <section className="vision-section" aria-labelledby="vision-title">
      <div className="vision-surface">
        <p className="vision-eyebrow">OUR VISION</p>
        <div className="vision-content">
          <img
            className="vision-image"
            src={cleaningCrewImage}
            alt="Solar cleaning professionals carefully cleaning rooftop panels"
          />
          <div className="vision-copy">
            <h2 id="vision-title">
              <span>Care for your panels.</span>
              <span>Respect for your home.</span>
              <span>A brighter everyday.</span>
            </h2>
            <p>
              We believe clean energy deserves thoughtful care. That means clear
              advice, a gentle clean and a team that treats your property with
              respect.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Vision
