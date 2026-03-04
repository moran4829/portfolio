import './SkillsProfile.css'

const PROFILE_IMAGE = '/Images/profile.avif'
const BG_IMAGE = '/Images/HILIGNTS.png'

const SKILLS = [
  'CX Leadership',
  'Product Strategy',
  'Data-Driven Decisions',
  'Security classification level 2',
]

export default function SkillsProfile() {
  return (
    <div className="skills-profile">
      <div className="skills-profile-bg-section">
        <div className="skills-profile-bg-wrap">
          <div
            className="skills-profile-bg-image"
            style={{ backgroundImage: `url('${BG_IMAGE}')` }}
          />
          <div className="skills-profile-bg-overlays">
            <div className="skills-profile-bg-overlay" data-layer="1" />
            <div className="skills-profile-bg-overlay" data-layer="2" />
            <div className="skills-profile-bg-overlay" data-layer="3" />
            <div className="skills-profile-bg-overlay" data-layer="4" />
            <div className="skills-profile-bg-overlay" data-layer="5" />
            <div className="skills-profile-bg-overlay" data-layer="6" />
            <div className="skills-profile-bg-overlay" data-layer="7" />
            <div className="skills-profile-bg-overlay" data-layer="8" />
          </div>
        </div>
        <div className="skills-profile-photo">
          <div className="skills-profile-photo-inner">
            <div className="skills-profile-photo-wrap">
              <img
                src={PROFILE_IMAGE}
                alt="Moran Feldman"
                decoding="auto"
                loading="lazy"
                onError={(e) => { e.target.src = 'https://placehold.co/160x160/000/f3f3f3?text=MF' }}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="skills-profile-chips">
        {SKILLS.map((skill, i) => (
          <div key={i} className="skills-profile-chip-container">
            <div className={`skills-profile-chip ${i === SKILLS.length - 1 ? 'skills-profile-chip-meta' : ''}`}>
              <span className="skills-profile-chip-text">{skill}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
