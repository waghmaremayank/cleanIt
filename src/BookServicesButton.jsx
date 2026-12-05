
import './BookServicesButton.css'

const pixelSquares = [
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

function BookServicesButton({ href = '#cleaning-services' }) {
  return (
    <a className="book-services-button" href={href} aria-label="Book Services">
      <svg
        aria-hidden="true"
        className="book-services-button-icon"
        viewBox="0 0 42 42"
      >
        {pixelSquares.map(([x, y]) => (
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
      <span className="book-services-button-label">Book Services</span>
    </a>
  )
}

export default BookServicesButton
