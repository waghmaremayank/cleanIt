import './WebsiteNavbar.css'
import BookServicesButton from './BookServicesButton'

const navigationLinks = [
  { label: 'Our work', href: '#work-title' },
  { label: 'Services', href: '#cleaning-services' },
  { label: 'Care plans', href: '#process-title' },
  { label: 'About', href: '#vision-title' },
]

function WebsiteNavbar() {
  return (
    <header className="site-header">
      <nav className="floating-nav" aria-label="Main navigation">
        <a className="navbar-brand" href="#hero-title">
          CleanIt
        </a>
        <ul className="navbar-links">
          {navigationLinks.map(({ label, href }) => (
            <li key={label}>
              <a className="navbar-link" href={href}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <BookServicesButton />
    </header>
  )
}

export default WebsiteNavbar
