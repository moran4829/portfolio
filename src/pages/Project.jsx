import { Link, useParams } from 'react-router-dom'
import { projects } from '../data'
import './Project.css'

export default function Project() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return (
      <div className="container project-page">
        <p>Project not found</p>
        <Link to="/projects">← Back to Projects</Link>
      </div>
    )
  }

  const otherProjects = projects.filter((p) => p.slug !== slug)
  const sections = project.sections
  const galleryImages = project.galleryImages ?? []

  return (
    <div className="project-page">
      <div className="project-back">
        <div className="container">
          <Link to="/projects" className="back-link">← Back to Projects</Link>
        </div>
      </div>

      <header className="project-header">
        <div className="container">
          <h1>{project.title}</h1>
          <div className="project-details">
            <div className="detail">
              <em>Client</em>
              <span>{project.client}</span>
            </div>
            <div className="detail">
              <em>Services</em>
              <span>{project.services}</span>
            </div>
            {project.figmaUrl && (
              <a
                href={project.figmaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-primary"
              >
                View in Figma
                <span className="cta-arrow">→</span>
              </a>
            )}
          </div>
        </div>
      </header>

      <div className="project-content">
        <div className="container">
          {sections.context && (
            <section className="project-section">
              <h2>Context</h2>
              <p>{sections.context}</p>
            </section>
          )}

          {galleryImages.length > 0 && galleryImages[0] && (
            <section className={`project-section project-gallery ${project.compactMedia ? 'gallery--compact' : ''}`}>
              <figure className="gallery-item">
                <img src={galleryImages[0]} alt={`${project.title} screenshot 1`} />
              </figure>
            </section>
          )}

          {project.hasBeforeAfter && !project.beforeAfterAfterChallenge && (
            <section className="project-section before-after">
              <div className="before-after-grid">
                <div>
                  <h3>Before</h3>
                  {project.beforeImage ? (
                    <img src={project.beforeImage} alt="Before" className="before-after-image" />
                  ) : (
                    <div className="placeholder-image" />
                  )}
                </div>
                <div>
                  <h3>After</h3>
                  {project.afterImage ? (
                    <img src={project.afterImage} alt="After" className="before-after-image" />
                  ) : (
                    <div className="placeholder-image" />
                  )}
                </div>
              </div>
            </section>
          )}

          {sections.challenge && (
            <section className="project-section">
              <h2>Challenge</h2>
              <p>{sections.challenge}</p>
            </section>
          )}

          {project.hasBeforeAfter && project.beforeAfterAfterChallenge && (
            <section className="project-section before-after">
              <div className="before-after-grid">
                <div>
                  <h3>Before</h3>
                  {project.beforeImage ? (
                    <img src={project.beforeImage} alt="Before" className="before-after-image" />
                  ) : (
                    <div className="placeholder-image" />
                  )}
                </div>
                <div>
                  <h3>After</h3>
                  {project.afterImage ? (
                    <img src={project.afterImage} alt="After" className="before-after-image" />
                  ) : (
                    <div className="placeholder-image" />
                  )}
                </div>
              </div>
            </section>
          )}

          {sections.role && (
            <section className="project-section">
              <h2>My Role and Actions</h2>
              <p>{sections.role}</p>
              {((project.roleMedia && project.roleMedia.length > 0) || galleryImages.length >= 2) && (
                <div className={`gallery-grid gallery-grid--after-role ${project.compactMedia ? 'gallery--compact' : ''} ${project.compactVideo ? 'gallery--compact-video-only' : ''}`}>
                  {project.roleMedia ? (
                    project.roleMedia.map((src, i) => {
                      const isVideo = /\.(mp4|webm|ogg)(\?|$)/i.test(src)
                      return (
                        <figure key={`role-${i}`} className={`gallery-item ${isVideo ? 'gallery-item--video' : ''}`}>
                          {isVideo ? (
                            <video src={src} className="gallery-media-video" autoPlay loop muted playsInline />
                          ) : (
                            <img src={src} alt={`${project.title} screenshot ${i + 2}`} />
                          )}
                        </figure>
                      )
                    })
                  ) : (
                    <>
                      {galleryImages[1] && (
                        <figure className="gallery-item">
                          <img src={galleryImages[1]} alt={`${project.title} screenshot 2`} />
                        </figure>
                      )}
                      {galleryImages[2] && (
                        <figure className="gallery-item">
                          <img src={galleryImages[2]} alt={`${project.title} screenshot 3`} />
                        </figure>
                      )}
                    </>
                  )}
                </div>
              )}
            </section>
          )}

          {(sections.solution || sections.outcomes || (project.solutionImages && project.solutionImages.length > 0)) && (
            <section className="project-section">
              <h2>Solution</h2>
              {sections.solution && <p>{sections.solution}</p>}
              {sections.outcomes && (
                <ul className="outcomes-list">
                  {sections.outcomes.map((outcome, i) => (
                    <li key={i}>{outcome}</li>
                  ))}
                </ul>
              )}
              {project.solutionImages && project.solutionImages.length > 0 && (
                <div className="gallery-grid gallery-grid--after-solution">
                  {project.solutionImages.map((src, i) => (
                    <figure key={i} className="gallery-item">
                      <img src={src} alt={`${project.title} solution ${i + 1}`} />
                    </figure>
                  ))}
                </div>
              )}
            </section>
          )}

          {sections.outcome && (
            <section className="project-section">
              <h2>Outcome</h2>
              <p>{sections.outcome}</p>
            </section>
          )}

          {sections.takeaway && (
            <section className="project-section highlight">
              <h2>Key Takeaway</h2>
              <p>{sections.takeaway}</p>
            </section>
          )}
        </div>
      </div>

      <section className="related-projects" id="my-projects">
        <div className="container">
          <h2 className="section-title">Check out some of my recent projects.</h2>
          <div className="project-list">
            {otherProjects.slice(0, 2).map((p) => (
              <Link key={p.id} to={`/projects/${p.slug}`} className="project-card">
                <div className="project-card-image">
                  <img src={p.image} alt={p.title} loading="lazy" />
                </div>
                <div className="project-card-content">
                  <h3>{p.title}</h3>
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
    </div>
  )
}
