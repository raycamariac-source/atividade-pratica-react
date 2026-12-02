function CartaoPerfil() {
  const nome = "Rayca Maria";
  const turma = "3º ano do Ensino Médio";
  const hobby = "Estudar e Assistir filmes";

  return (
    <div className="card shadow m-4 mx-auto" style={{ maxWidth: "500px" }}>

      <div className="card-header bg-dark text-white text-center">
        <h2>Meu Perfil</h2>
      </div>

      <div className="card-body text-center">
        <p><strong>Nome:</strong> {nome}</p>
        <p><strong>Turma:</strong> {turma}</p>
        <p><strong>Hobby:</strong> {hobby}</p>
      </div>

      <div className="card-footer text-center text-muted">
        Perfil pessoal
      </div>

    </div>
  );
}

export default CartaoPerfil;