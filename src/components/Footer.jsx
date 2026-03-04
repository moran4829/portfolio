import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <h1 className="footer-tagline">
          Driving customer experience with business vision, product focus, and fast
          execution—creating meaningful results that last.
        </h1>
        <div className="footer-links">
          <a href="mailto:moranpe@gmail.com">Moranpe@gmail.com</a>
          <a href="tel:0522506426">0522-506426</a>
          <a
            href="https://www.linkedin.com/in/moran-feldman-7b5b015/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
        <p className="footer-credit">
          <span className="footer-credit-text">This site was built by me with</span>
          <span className="footer-credit-badges">
            <span className="footer-credit-badge">Cursor</span>
            <span className="footer-credit-badge">React</span>
          </span>
        </p>
      </div>
    </footer>
  )
}
