import './framework/bootstrap.min.css';
import './framework/bootstrap.bundle.min.js';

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