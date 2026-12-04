import './WebsiteNavbar.css'

const navigationLinks = [
  { label: 'Our work', href: '#work-title' },
  { label: 'Services', href: '#cleaning-services' },
  { label: 'Care plans', href: '#process-title' },
  { label: 'About', href: '#vision-title' },
]

const pixelMarkSquares = [
  [14, 13],
  [17.25, 13],
  [17.25, 16.25],
  [20.5, 16.25],
  [20.5, 19.5],
  [23.75, 19.5],
  [20.5, 22.75],
  [17.25, 22.75],
  [17.25, 26],
  [14, 26],
]

function PixelMark() {
  return (
    <svg aria-hidden="true" className="booking-icon" viewBox="0 0 42 42">
      {pixelMarkSquares.map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="3.25"
          height="3.25"
          rx=".49"
          fill="#fff"
          stroke="#000"
          strokeWidth=".05"
        />
      ))}
    </svg>
  )
}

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
      <a
        className="book-services-link"
        href="#cleaning-services"
        aria-label="Book Services"
      >
        <PixelMark />
        <span className="book-services-label">Book Services</span>
      </a>
    </header>
  )
}

export default WebsiteNavbar
