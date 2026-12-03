function Cabecalho() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">

        <a className="navbar-brand fw-bold" href="#">
          Rayca | Meu Perfil
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menuPrincipal"
          aria-controls="menuPrincipal"
          aria-expanded="false"
          aria-label="Abrir menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menuPrincipal">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <a className="nav-link active" href="#">
                Início
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#perfil">
                Perfil
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#rodape">
                Contato
              </a>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Cabecalho;