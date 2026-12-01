import React, { useState } from "react";
import Login from "./components/Login";
import Menu from "./components/Menu";
import Welcome from "./components/Welcome";
import DocenteForm from "./components/DocenteForm";
import ListDocentes from "./components/ListDocentes";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [usuario, setUsuario] = useState("");
  const [activeScreen, setActiveScreen] = useState("welcome");
  const [docentes, setDocentes] = useState([]);
  const [docenteToEdit, setDocenteToEdit] = useState(null);

  function handleLogin(nome) {
    setUsuario(nome);
    setLoggedIn(true);
  }

  function handleAddDocente(docente) {
    setDocentes([...docentes, docente]);
    setActiveScreen("listar");
  }

  function handleUpdateDocente(docenteAtualizado) {
    const novaLista = docentes.map((docente) =>
      docente.id === docenteAtualizado.id
        ? docenteAtualizado
        : docente
    );

    setDocentes(novaLista);
    setDocenteToEdit(null);
    setActiveScreen("listar");
  }

  function handleDeleteDocente(id) {
    const novaLista = docentes.filter(
      (docente) => docente.id !== id
    );

    setDocentes(novaLista);
  }

  function handleEditDocente(docente) {
    setDocenteToEdit(docente);
    setActiveScreen("cadastrar");
  }

  function handleNewDocente() {
    setDocenteToEdit(null);
    setActiveScreen("cadastrar");
  }

  if (!loggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div>
      <Menu
        setActiveScreen={setActiveScreen}
        handleNewDocente={handleNewDocente}
      />

      {activeScreen === "welcome" && (
        <Welcome usuario={usuario} />
      )}

      {activeScreen === "cadastrar" && (
        <DocenteForm
          docenteToEdit={docenteToEdit}
          handleAddDocente={handleAddDocente}
          handleUpdateDocente={handleUpdateDocente}
        />
      )}

      {activeScreen === "listar" && (
        <ListDocentes
          docentes={docentes}
          handleEditDocente={handleEditDocente}
          handleDeleteDocente={handleDeleteDocente}
        />
      )}
    </div>
  );
}

export default App;