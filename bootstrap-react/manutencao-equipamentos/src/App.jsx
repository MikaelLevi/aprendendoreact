import { useState } from "react";
import FormManutencao from "./components/FormManutencao";
import TabelaManutencoes from "./components/TabelaManutencoes";
import NavBar from "./components/NavBar";

function App() {
  const [aba, setAba] = useState("registro");
  const [manutencoes, setManutencoes] = useState([]);

  function adicionarManutencao(manutencao) {
    setManutencoes([...manutencoes, manutencao]);
  }

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Registro de Manutenção</h1>

      <NavBar aba={aba} setAba={setAba} />

      {aba === "registro" && (
        <FormManutencao
          adicionarManutencao={adicionarManutencao}
          manutencoes={manutencoes}
        />
      )}

      {aba === "historico" && (
        <TabelaManutencoes manutencoes={manutencoes} />
      )}
    </div>
  );
}

export default App;