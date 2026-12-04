import './CarePackages.css'

const packages = [
  {
    category: 'ONE-OFF CLEAN',
    title: 'A fresh start.',
    summary: 'For panels that need a little attention.',
    features: [
      'Panel surface cleaning',
      'Access and soiling assessment',
      'Completion photos',
    ],
  },
  {
    category: 'REGULAR CARE',
    title: 'Stay one step ahead.',
    summary: 'A practical plan around your property.',
    features: [
      'Everything in a one-off clean',
      'Agreed cleaning schedule',
      'Friendly visit reminders',
    ],
    featured: true,
  },
  {
    category: 'COMMERCIAL',
    title: 'Care at a larger scale.',
    summary: 'A tailored approach for business arrays.',
    features: [
      'Site-specific cleaning plan',
      'Access and safety assessment',
      'Flexible maintenance scheduling',
    ],
  },
]

function CarePackages() {
  return (
    <section className="care-packages-section" aria-labelledby="care-packages-title">
      <h2 className="care-packages-heading" id="care-packages-title">
        <span aria-hidden="true">•</span> Care plans
      </h2>
      <div className="care-packages-subheading">
        <p>The right care for your array.</p>
        <p>Every property is different. All services are individually quoted.</p>
      </div>
      <div className="care-packages-grid">
        {packages.map(({ category, title, summary, features, featured }) => (
          <article
            className={
              featured ? 'care-package care-package--featured' : 'care-package'
            }
            key={category}
          >
            <p className="care-package-category">{category}</p>
            <h3 className="care-package-title">{title}</h3>
            <p className="care-package-summary">{summary}</p>
            <div className="care-package-divider" />
            <ul className="care-package-features">
              {features.map((feature) => (
                <li key={feature}>
                  <span aria-hidden="true">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
            <a className="care-package-quote" href="#service-types">
              REQUEST YOUR QUOTE <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default CarePackages
