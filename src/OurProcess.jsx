






import './OurProcess.css'

const processSteps = [
  {
    title: 'Tell us about your panels',
    description:
      'Share your panel count, roof details and a few photos. We confirm access and provide a clear written quote.',
  },
  {
    title: 'We assess and prepare',
    description:
      'We check the surface, access and conditions, then choose a suitable cleaning approach.',
  },
  {
    title: 'A gentle, thorough clean',
    description:
      'Soft-brush cleaning and purified water remove everyday dirt, pollen and bird mess.',
  },
  {
    title: 'See the finish. Plan the care.',
    description:
      'We share completion photos and suggest a sensible care schedule for your property.',
  },
]

function OurProcess() {
  return (
    <section className="process-section" aria-labelledby="process-title">
      <div className="process-intro">
        <p className="process-eyebrow">OUR PROCESS</p>
        <h2 className="process-title" id="process-title">
          <span>From build-up</span>
          <span>to a clearer view.</span>
        </h2>
        <p className="process-description">
          A simple service, thoughtfully done. We keep you informed from the
          first quote to the final rinse.
        </p>
      </div>

      <ol className="process-steps">
        {processSteps.map((step, index) => (
          <li className="process-step" key={step.title}>
            <span className="process-step-number">
              // {String(index + 1).padStart(2, '0')}
            </span>
            <div className="process-step-copy">
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default OurProcess
