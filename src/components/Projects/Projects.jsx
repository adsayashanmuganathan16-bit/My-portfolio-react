import './Projects.css'

const projects = [
  {
    title: 'Student Management System',
    description: 'Built CRUD API using Node.js, Express, MongoDB and Mongoose. Managed student records and connected MongoDB Atlas database.',
  },
  {
    title: 'Signup & Authentication Form',
    description: 'Developed a registration form with password validation, show/hide password and localStorage integration.',
  },
]

function Projects() {
  return (
    <section className="card" id="projects">
      <h2>Projects</h2>
      {projects.map((project) => (
        <div className="project-box" key={project.title}>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>
      ))}
    </section>
  )
}

export default Projects
