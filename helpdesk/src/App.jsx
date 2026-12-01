import React, { useEffect, useState } from "react";
import NavBar from "./components/NavBar";
import FormChamado from "./components/FormChamado";
import ListaChamados from "./components/ListaChamados";

function App() {
  const [chamados, setChamados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [paginaAtiva, setPaginaAtiva] = useState("form");

  useEffect(() => {
    async function buscarChamados() {
      try {
        const resposta = await fetch(
          "http://localhost:3000/chamados"
        );

        const dados = await resposta.json();

        setChamados(dados);
      } catch (error) {
        console.error("Erro ao buscar chamados:", error);
      } finally {
        setLoading(false);
      }
    }

    buscarChamados();
  }, []);

  function handleAdicionarChamado(novoChamado) {
    setChamados((prev) => [...prev, novoChamado]);
  }

  return (
    <>
      <NavBar
        paginaAtiva={paginaAtiva}
        onMudarPagina={setPaginaAtiva}
      />

      {paginaAtiva === "form" && (
        <FormChamado
          onAdicionarChamado={handleAdicionarChamado}
          onMudarPagina={setPaginaAtiva}
        />
      )}

      {paginaAtiva === "lista" && (
        <ListaChamados
          chamados={chamados}
          loading={loading}
        />
      )}
    </>
  );
}

export default App;