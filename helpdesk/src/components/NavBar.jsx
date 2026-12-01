import React from "react";

function NavBar({ paginaAtiva, onMudarPagina }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <span className="navbar-brand">
          Helpdesk TI
        </span>

        <div className="navbar-nav">
          <button
            className={`nav-link ${
              paginaAtiva === "form" ? "active" : ""
            }`}
            onClick={() => onMudarPagina("form")}
          >
            Abrir Chamado
          </button>

          <button
            className={`nav-link ${
              paginaAtiva === "lista" ? "active" : ""
            }`}
            onClick={() => onMudarPagina("lista")}
          >
            Chamados Abertos
          </button>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;