import './Benefits.css'

const benefits = [
  {
    number: '01',
    title: 'Gentle by design',
    description:
      'Purified water and soft brushes. A careful method chosen around your panels and access.',
  },
  {
    number: '02',
    title: 'A clear quote first',
    description:
      'No one-size-fits-all price. We assess your array, access and cleaning needs before booking.',
  },
  {
    number: '03',
    title: 'Care you can see',
    description:
      'Before-and-after photos and a visual care check, so you know exactly what has been done.',
  },
]

function Benefits() {
  return (
    <section className="benefits-section" aria-labelledby="benefits-title">
      <div className="benefits-surface">
        <h2 className="benefits-heading" id="benefits-title">
          <span>Clear the build-up.</span>
          <span>Care for your investment.</span>
        </h2>
        <p className="benefits-intro">
          Dust, pollen and bird mess can block sunlight. Our considered cleaning
          approach removes surface build-up without harsh treatment.
        </p>
        <div className="benefits-grid">
          {benefits.map(({ number, title, description }) => (
            <article className="benefit-card" key={number}>
              <span className="benefit-number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Benefits
