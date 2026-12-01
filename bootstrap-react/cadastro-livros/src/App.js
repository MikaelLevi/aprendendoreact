import { useState } from "react";
import FormLivro from "./FormLivro";
import Acervo from "./Acervo";

function App() {
  const [aba, setAba] = useState("cadastro");
  const [livros, setLivros] = useState([]);

  function adicionarLivro(livro) {
    setLivros([...livros, livro]);
  }

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Cadastro de Livros</h1>

      <nav className="nav nav-tabs mb-4">
        <button
          className={`nav-link ${aba === "cadastro" ? "active" : ""}`}
          onClick={() => setAba("cadastro")}
        >
          Cadastro
        </button>

        <button
          className={`nav-link ${aba === "acervo" ? "active" : ""}`}
          onClick={() => setAba("acervo")}
        >
          Acervo
        </button>
      </nav>

      {aba === "cadastro" && (
        <FormLivro adicionarLivro={adicionarLivro} livros={livros} />
      )}

      {aba === "acervo" && <Acervo livros={livros} />}
    </div>
  );
}

export default App;