export function Header() {
  return (
    <header className="cabecalho">
      <div className="container cabecalho-conteudo">
        <h1 className="logo">FECS</h1>
        <nav aria-label="Menu principal">
          <ul className="menu">
            <li>
              <a href="#inicio">Início</a>
            </li>
            <li>
              <a href="#sobre">Sobre</a>
            </li>
            <li>
              <a href="#projetos">Portfólio</a>
            </li>
            <li>
              <a href="#contatos">Contato</a>
            </li>
          </ul>
        </nav>
        <a href="#contatos" className="cabecalho-cta">
          Contrate-me
        </a>
      </div>
    </header>
  )
}
