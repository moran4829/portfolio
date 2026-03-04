import { Link } from 'react-router-dom'
import './Header.css'

export default function Header() {
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <Link to="/" className="logo">
            Moran Feldman
          </Link>
        </div>
      </header>
      {/* Sticky menu - shown on all pages */}
      <nav className="nav-pill">
        <div className="nav-pill-inner">
          <Link to="/#hero" className="nav-pill-link">Home</Link>
          <Link to="/projects" className="nav-pill-link">Case Studies</Link>
          <a href="https://drive.google.com/file/d/1Aj17GZb1xNNjYY1AVJgnXZ4JMMs0Gcqk/view" target="_blank" rel="noopener noreferrer" className="nav-pill-link">My Resume</a>
        </div>
      </nav>
    </>
  )
}
