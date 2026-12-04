import './Work.css'
import residentialImage from './assets/work-residential.jpeg'
import panelSafeImage from './assets/work-panel-safe.jpeg'
import ongoingImage from './assets/work-ongoing.jpeg'

const workCards = [
  {
    image: residentialImage,
    alt: 'A home with a rooftop solar array',
    category: 'RESIDENTIAL CARE',
    title: 'A fresh start for your roof.',
    details: 'Rooftop arrays  /  One-off cleaning',
  },
  {
    image: panelSafeImage,
    alt: 'A soft brush cleaning a solar panel',
    category: 'PANEL-SAFE CLEANING',
    title: 'The details make a difference.',
    details: 'Soft brushes  /  Purified water',
  },
  {
    image: ongoingImage,
    alt: 'Solar panels across a residential rooftop',
    category: 'ONGOING CARE',
    title: 'A little care. A lasting habit.',
    details: 'Seasonal visits  /  Planned around you',
  },
]

function Work() {
  return (
    <section className="work-section" aria-labelledby="work-title">
      <h2 className="work-heading" id="work-title">
        <span aria-hidden="true">•</span> Our work
      </h2>
      <div className="work-subheading">
        <p>Careful work. Clearer panels.</p>
        <a className="work-services-link" href="#cleaning-services">
          EXPLORE OUR CLEANING SERVICES <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="work-grid">
        {workCards.map(({ image, alt, category, title, details }) => (
          <article className="work-card" key={category}>
            <img className="work-card-image" src={image} alt={alt} />
            <p className="work-card-category">{category}</p>
            <h3 className="work-card-title">{title}</h3>
            <p className="work-card-details">{details}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Work
