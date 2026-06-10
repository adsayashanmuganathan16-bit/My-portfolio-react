import './Skills.css'

const skills = ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'Node.js', 'MongoDB']

function Skills() {
  return (
    <section className="card" id="skills">
      <h2>Technical Stack</h2>
      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-item" key={skill}>{skill}</div>
        ))}
      </div>
    </section>
  )
}

export default Skills
