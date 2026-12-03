import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import Cabecalho from './components/Cabecalho';
import CartaoPerfil from './components/CartaoPerfil';
import Rodape from './components/Rodape';

function App() {
  return (
    <>
      <Cabecalho />

      <main className="container">
        <CartaoPerfil />
      </main>

      <Rodape />
    </>
  );
}

export default App;