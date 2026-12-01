import React from "react";

function Welcome({ usuario }) {
  return (
    <div className="container mt-5 text-center">
      <h1>
        Bem-vindo, {usuario}!
      </h1>

      <p className="lead">
        Sistema de Cadastro de Docentes
      </p>

      <p>
        Utilize o menu acima para cadastrar ou listar os docentes.
      </p>
    </div>
  );
}

export default Welcome;