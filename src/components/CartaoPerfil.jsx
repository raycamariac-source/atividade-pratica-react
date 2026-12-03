function CartaoPerfil() {
  const nome = "Rayca Maria";
  const turma = "3º ano do Ensino Médio";
  const hobby = "Estudar e assistir filmes";

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">

          <div className="card shadow-lg border-0 rounded-4">

            <div className="card-header bg-primary text-white text-center py-4">
              <h2 className="fw-bold mb-0">Meu Perfil</h2>
              <p className="mb-0">Conheça um pouco sobre mim!</p>
            </div>

            <div className="card-body text-center p-4">

              <h3 className="fw-bold text-primary">{nome}</h3>

              <p className="text-muted">
                Estudante de Desenvolvimento Web
              </p>

              <hr />

              <div className="text-start">
                <p>
                  <strong>🎓 Turma:</strong> {turma}
                </p>

                <p>
                  <strong>🎬 Hobby:</strong> {hobby}
                </p>

                <p>
                  <strong>💻 Área de interesse:</strong> Biomedicina
                </p>
              </div>

              <div className="mb-3">
                <span className="badge bg-primary m-1">React JS</span>
                <span className="badge bg-success m-1">Bootstrap</span>
                <span className="badge bg-secondary m-1">HTML</span>
                <span className="badge bg-dark m-1">CSS</span>
              </div>

              <div className="alert alert-info mt-3">
                Seja bem-vindo ao meu perfil!
              </div>

              <button className="btn btn-primary rounded-pill px-4">
                Conhecer perfil
              </button>

            </div>

            <div className="card-footer text-center text-muted py-3">
              Perfil pessoal • Desenvolvido com React JS
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default CartaoPerfil;