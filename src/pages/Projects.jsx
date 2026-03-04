import { Link } from 'react-router-dom'
import { projects } from '../data'
import './Projects.css'

export default function Projects() {
  return (
    <div className="projects-page">
      <section className="projects-section" id="my-projects">
        <div className="container">
          <div className="section-head">
            <span className="section-dot" />
            <span className="section-label">Case Studies</span>
          </div>
          <h2 className="projects-title">
            Where product thinking meets
            <br />
            design execution
          </h2>
          <div className="projects-grid">
            {projects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
                className="project-card"
              >
                <div className="project-card-image">
                  <img src={project.image} alt={project.title} />
                </div>
                <div className="project-card-content">
                  <h3>{project.title}</h3>
                  <img src="/Images/View%20Project.svg" alt="View project" className="project-view" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
