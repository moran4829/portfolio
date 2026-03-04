import { Link } from 'react-router-dom'
import { projects, values, careerHighlights } from '../data'
import SkillsProfile from '../components/SkillsProfile'
import ScrollReveal from '../components/ScrollReveal'
import LottieAnimation from '../components/LottieAnimation'
import './Home.css'

const PROFILE_IMAGE = '/Images/profile.avif'

export default function Home() {
  return (
    <>
      <ScrollReveal>
      <section className="hero" id="hero">
        <video
          className="hero-video"
          autoPlay
          loop
          muted
          playsInline
          poster=""
        >
          <source src="/Images/bgvideo.mp4" type="video/mp4" />
        </video>
        <div className="hero-bg" />
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-text-block">
              <div className="hero-greeting-row">
                <h1 className="hero-greeting">Hey, I'm</h1>
                <div className="hero-profile-small">
                  <img src={PROFILE_IMAGE} alt="Moran Feldman" onError={(e) => { e.target.src = 'https://placehold.co/72x48/171717/f3f3f3?text=MF' }} />
                </div>
                <h1 className="hero-name-inline">Moran Feldman</h1>
              </div>
              <h1 className="hero-title">
                Product-minded CX Leader
                <br />
                with 20+ years of experience
              </h1>
            </div>
            <p className="hero-tagline">
              Transforming complex challenges into digital products that drive growth
              and delight users
            </p>
            <Link to="/projects" className="cta-primary">
              👉 Explore My Work
              <span className="cta-arrow">→</span>
            </Link>
          </div>
        </div>
      </section>
      </ScrollReveal>

      <ScrollReveal>
      <section className="section case-studies" id="case-studies">
        <div className="container">
          <div className="section-head">
            <span className="section-dot" />
            <span className="section-label">Case Studies</span>
          </div>
          <h2 className="section-title">
            Where product thinking meets
            <br />
            design execution
          </h2>
          <div className="project-list">
            {projects.slice(0, 3).map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
                className="project-card"
              >
                <div className="project-card-image">
                  <img src={project.image} alt={project.title} loading="lazy" />
                </div>
                <div className="project-card-content">
                  <h3>{project.title}</h3>
                  <img src="/Images/View%20Project.svg" alt="View project" className="project-view" />
                </div>
              </Link>
            ))}
          </div>
          <Link to="/projects" className="cta-tertiary">
            See All
            <span className="cta-arrow">→</span>
          </Link>
        </div>
      </section>
      </ScrollReveal>

      <ScrollReveal>
      <section className="section career" id="career">
        <div className="container">
          <div className="section-head">
            <span className="section-dot" />
            <span className="section-label">Career Highlights</span>
          </div>
          <h2 className="section-title">
            The experience that turns goals
            <br />
            into results
          </h2>
          <SkillsProfile />
          <div className="career-list">
            {careerHighlights.map((item, i) => (
              <div key={i} className="career-item">
                <div className="career-item-header">
                  <h4>{item.title}</h4>
                  <span className="career-period">{item.period}</span>
                </div>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
          <div className="career-cta">
            <h3 className="cta-heading">Let's Create Impact Together</h3>
            <a href="mailto:moranpe@gmail.com" className="cta-primary">
              Get In Touch Today
              <span className="cta-arrow">→</span>
            </a>
          </div>
        </div>
      </section>
      </ScrollReveal>

      <ScrollReveal>
      <section className="section values" id="values">
        <div className="container">
          <div className="section-head">
            <span className="section-dot" />
            <span className="section-label">My Value</span>
          </div>
          <h2 className="section-title">What do i bring to the table</h2>
          <div className="value-spotlight">
            <span className="value-spotlight-label">AI-Driven Product Creation</span>
            <h3 className="value-spotlight-title">Turning AI into Real Product Impact</h3>
            <p className="value-spotlight-p">
              I actively integrate AI tools into my product design process to move faster, think more creatively, and deliver smarter solutions. I've developed a custom AI creativity assistant to support ideation frameworks, build working websites and prototypes using Cursor, and even created a usability testing system that helps evaluate and improve digital products. By combining UX leadership, product thinking, and hands-on experimentation with AI tools, I turn emerging technologies into practical workflows that improve both the design process and the final user experience.
            </p>
            <div className="value-video-row">
              <LottieAnimation src="/Json/Cognitive%20Thinking.json" className="value-lottie" />
              <span className="value-id">- 001</span>
            </div>
          </div>
          <div className="values-grid">
            {values.map((value) => (
              <div key={value.id} className="value-card">
                <h4>{value.title}</h4>
                <h5>{value.subtitle}</h5>
                <p>{value.description}</p>
                <div className="value-video-row">
                  {value.lottie && (
                    <LottieAnimation
                      src={value.lottie}
                      className="value-lottie"
                    />
                  )}
                  <span className="value-id">- {value.id}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      </ScrollReveal>
    </>
  )
}
