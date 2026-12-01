import React from "react";

function Menu({ setActiveScreen, handleNewDocente }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <span className="navbar-brand">
          Cadastro de Docentes
        </span>

        <div>
          <button
            className="btn btn-light me-2"
            onClick={() => setActiveScreen("welcome")}
          >
            Início
          </button>

          <button
            className="btn btn-light me-2"
            onClick={handleNewDocente}
          >
            Cadastrar
          </button>

          <button
            className="btn btn-light"
            onClick={() => setActiveScreen("listar")}
          >
            Listar
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Menu;