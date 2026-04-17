function ProjectCard({ project }) {
  const linkExterno = project.link?.startsWith('http')

  return (
    <article className="card-projeto">
      <div
        className="thumb-projeto"
        aria-hidden="true"
        style={
          project.image
            ? {
                backgroundImage: `url(${project.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }
            : undefined
        }
      ></div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>

      <div className="tecnologias">
        {project.tags.map((tag) => (
          <span key={`${project.id}-${tag}`} className="badge">
            {tag}
          </span>
        ))}
      </div>

      <a
        className="btn-projeto"
        href={project.link}
        {...(linkExterno
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
      >
        Ver projeto
      </a>
    </article>
  )
}

export function ProjectsSection({ projects }) {
  return (
    <section id="projetos" className="secao bloco reveal-section">
      <div className="container">
        <h2>Portfólio</h2>
        <div className="portfolio-layout">
          <ul className="portfolio-filtros">
            <li>Todos</li>
            <li>Design web</li>
            <li>Desenvolvimento</li>
            
          </ul>
          <div className="grid-projetos" aria-live="polite">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
