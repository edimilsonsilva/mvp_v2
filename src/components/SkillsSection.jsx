const skills = [
  'Desenvolvimento full stack',
  'React',
  'Node.js',
  'JavaScript',
  'HTML5 e CSS3',
  'Design de interface',
  'Consumo de APIs',
  'Responsividade',
]

export function SkillsSection() {
  return (
    <section id="skills" className="secao bloco reveal-section">
      <div className="container">
        <h2>Habilidades</h2>
        <div className="skills-grid">
          {skills.map((skill) => (
            <span key={skill} className="skill-item">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
