import React, { useState } from "react";

function Login({ onLogin }) {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (usuario && senha) {
      onLogin(usuario);
    }
  }

  return (
    <div className="container mt-5">
      <div className="card p-4 mx-auto login-card">
        <h2 className="text-center mb-4">
          Login
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Nome</label>

            <input
              type="text"
              className="form-control"
              value={usuario}
              onChange={(event) =>
                setUsuario(event.target.value)
              }
            />
          </div>

          <div className="mb-3">
            <label>Senha</label>

            <input
              type="password"
              className="form-control"
              value={senha}
              onChange={(event) =>
                setSenha(event.target.value)
              }
            />
          </div>

          <button className="btn btn-primary w-100">
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;