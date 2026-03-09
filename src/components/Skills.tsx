const skills = [
  'React', 'TypeScript', 'Angular', 'Ionic',
  'JavaScript', 'Firebase', 'HTML', 'CSS',
]

const Skills = () => {
  return (
    <section id="skills" className="section">
      <p className="section-label">What I work with</p>
      <h2>Skills</h2>

      <div className="skills-grid">
        {skills.map(skill => (
          <div key={skill} className="skill-tag">{skill}</div>
        ))}
      </div>
    </section>
  )
}

export default Skills