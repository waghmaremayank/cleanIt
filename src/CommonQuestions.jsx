import { useState } from 'react'
import './CommonQuestions.css'

const questions = [
  {
    question: 'How often should my panels be cleaned?',
    answer:
      'It depends on local dust, pollen, bird activity and the panel maker’s guidance. We assess the build-up and discuss a sensible schedule rather than assuming every home needs the same frequency.',
  },
  {
    question: 'How much does panel cleaning cost?',
    answer:
      'Your quote depends on the panel count, roof height, access and level of soiling. Send us a few photos and property details so we can confirm the method, scope and written price before booking.',
  },
  {
    question: 'Do you use pressure washers or chemicals?',
    answer:
      'Our standard approach uses purified water and suitable soft brushes, not high-pressure jets or abrasive tools. We check the panel maker’s guidance and site conditions before choosing a method.',
  },
  {
    question: 'Do I need to be home for the visit?',
    answer:
      'Not always. We agree access, water supply and any other requirements beforehand. If we can work safely without you there, we share the after-clean photos and notes once the visit is complete.',
  },
  {
    question: 'Will cleaning improve my energy output?',
    answer:
      'Removing dirt can help panels receive light more effectively, but the result depends on soiling, weather and system condition. We do not promise a fixed percentage gain or diagnose electrical faults.',
  },
  {
    question: 'Can you clean commercial solar arrays?',
    answer:
      'Yes. We can plan cleaning for suitable commercial rooftops and ground-mounted arrays. We assess access, site rules and working hours first, then agree the scope and documentation for the visit.',
  },
]

function CommonQuestions() {
  const [openQuestion, setOpenQuestion] = useState(0)

  return (
    <section
      className="common-questions-section"
      aria-labelledby="common-questions-title"
    >
      <div className="questions-surface">
        <p className="questions-eyebrow">COMMON QUESTIONS</p>
        <div className="questions-content">
          <div className="questions-intro">
            <h2 id="common-questions-title">
              <span>A little clarity.</span>
              <span>Before we clean.</span>
            </h2>
            <p className="questions-description">
              Everything you need to know about caring for your solar panels.
            </p>
            <a className="questions-quote-button" href="#service-types">
              <span>Free quote</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="questions-accordion">
            {questions.map(({ question, answer }, index) => {
              const isOpen = openQuestion === index
              const buttonId = `common-question-${index + 1}`
              const answerId = `common-answer-${index + 1}`

              return (
                <div
                  className={
                    isOpen
                      ? 'common-question common-question--open'
                      : 'common-question'
                  }
                  key={question}
                >
                  <button
                    className="common-question-toggle"
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() =>
                      setOpenQuestion(isOpen ? null : index)
                    }
                  >
                    <span>{question}</span>
                    <span className="common-question-icon" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div
                      className="common-question-answer"
                      id={answerId}
                      role="region"
                      aria-labelledby={buttonId}
                    >
                      {answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default CommonQuestions
