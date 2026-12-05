import './Footer.css'

const footerLinks = [
  { label: 'Our work', href: '#work-title' },
  { label: 'Services', href: '#cleaning-services' },
  { label: 'Care plans', href: '#process-title' },
  { label: 'About', href: '#vision-title' },
]

function Footer() {
  return (
    <footer className="site-footer" data-node-id="482:852">
      <div className="footer-copy">
        <p className="footer-eyebrow">READY FOR A CLEARER VIEW?</p>
        <h2>
          <span>Let your</span>
          <span>panels shine.</span>
        </h2>
        <p className="footer-description">
          <span>Tell us a little about your property.</span>
          <span>We’ll take care of the next step.</span>
        </p>
      </div>

      <span className="footer-wordmark" aria-hidden="true">CleanIt</span>

      <div className="footer-bottom">
        <div className="footer-divider" aria-hidden="true" />
        <p className="footer-tagline">Solar panel cleaning. Thoughtfully done.</p>
        <nav className="footer-nav" aria-label="Footer navigation">
          {footerLinks.map(({ label, href }) => (
            <a key={label} href={href}>{label}</a>
          ))}
        </nav>
        <p className="footer-copyright">© 2026 CleanIt. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
