import { useState } from 'react'

export function HeroSection() {
  const [showFallback, setShowFallback] = useState(false)

  return (
    <section id="inicio" className="hero reveal-section">
      <div className="container hero-conteudo">
        <div className="hero-texto">
          <p className="hero-sauda">Olá, meu nome é</p>
          <h2>Francisco Edimilson da Conceição Silva</h2>
          <p className="hero-cargo">Estudante | Tecnólogo em Sistemas para Internet</p>
          <p className="hero-descricao">
            Desenvolvimento web com foco em interfaces modernas, performance e
            boa experiência do usuário.
          </p>
          <a href="#contatos" className="hero-cta">
            Entre em contato
          </a>
        </div>
        <div className="hero-foto" aria-label="Foto de perfil">
          <div className="hero-foto-circulo">
            {!showFallback ? (
              <img
                src="/profile.jpg"
                alt="Foto de perfil"
                onError={() => setShowFallback(true)}
              />
            ) : (
              <span>FR</span>
            )}
          </div>
          <p>Boa Hora, Piauí - Brasil</p>
        </div>
      </div>
      <aside className="hero-social" aria-label="Redes sociais">
        <a
          href="https://github.com/seuusuario"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.21.68-.48v-1.7c-2.78.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.63.07-.62.07-.62 1 .07 1.53 1.04 1.53 1.04.9 1.54 2.34 1.09 2.91.83.09-.66.35-1.1.63-1.36-2.22-.26-4.55-1.1-4.55-4.95 0-1.09.39-1.98 1.03-2.68-.11-.25-.45-1.27.09-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.9-1.29 2.74-1.02 2.74-1.02.55 1.37.21 2.39.1 2.64.64.7 1.02 1.59 1.02 2.68 0 3.86-2.34 4.69-4.57 4.94.36.31.68.91.68 1.84v2.72c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
          </svg>
        </a>
       
      </aside>
    </section>
  )
}
