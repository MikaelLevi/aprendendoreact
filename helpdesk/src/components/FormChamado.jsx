import React, { useState } from "react";

function FormChamado({ onAdicionarChamado, onMudarPagina }) {
  const [solicitante, setSolicitante] = useState("");
  const [setor, setSetor] = useState("");
  const [tipo, setTipo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [prioridade, setPrioridade] = useState("");

  const [erros, setErros] = useState({});
  const [enviando, setEnviando] = useState(false);

  function validar() {
    const novosErros = {};

    if (solicitante.length < 3) {
      novosErros.solicitante =
        "O nome deve ter pelo menos 3 caracteres.";
    }

    if (!setor) {
      novosErros.setor = "Selecione um setor.";
    }

    if (!tipo) {
      novosErros.tipo = "Selecione o tipo de problema.";
    }

    if (descricao.length < 10) {
      novosErros.descricao =
        "A descrição deve ter pelo menos 10 caracteres.";
    }

    if (!prioridade) {
      novosErros.prioridade =
        "Selecione uma prioridade.";
    }

    return novosErros;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const novosErros = validar();

    setErros(novosErros);

    if (Object.keys(novosErros).length > 0) {
      return;
    }

    const chamado = {
      solicitante,
      setor,
      tipo,
      descricao,
      prioridade
    };

    setEnviando(true);

    try {
      const resposta = await fetch(
        "http://localhost:3000/chamados",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(chamado)
        }
      );

      const novoChamado = await resposta.json();

      onAdicionarChamado(novoChamado);

      setSolicitante("");
      setSetor("");
      setTipo("");
      setDescricao("");
      setPrioridade("");
      setErros({});

      onMudarPagina("lista");
    } catch (error) {
      console.error("Erro ao cadastrar chamado:", error);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">
        Abrir Chamado
      </h2>

      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <label className="form-label">
            Nome do Solicitante
          </label>

          <input
            type="text"
            className={`form-control ${
              erros.solicitante ? "is-invalid" : ""
            }`}
            value={solicitante}
            onChange={(event) =>
              setSolicitante(event.target.value)
            }
          />

          {erros.solicitante && (
            <div className="invalid-feedback">
              {erros.solicitante}
            </div>
          )}
        </div>


        <div className="mb-3">
          <label className="form-label">
            Setor
          </label>

          <select
            className={`form-select ${
              erros.setor ? "is-invalid" : ""
            }`}
            value={setor}
            onChange={(event) =>
              setSetor(event.target.value)
            }
          >
            <option value="">
              Selecione um setor
            </option>

            <option value="TI">TI</option>
            <option value="RH">RH</option>
            <option value="Financeiro">
              Financeiro
            </option>
            <option value="Operações">
              Operações
            </option>
            <option value="Comercial">
              Comercial
            </option>
          </select>

          {erros.setor && (
            <div className="invalid-feedback">
              {erros.setor}
            </div>
          )}
        </div>


        <div className="mb-3">
          <label className="form-label">
            Tipo de Problema
          </label>

          <select
            className={`form-select ${
              erros.tipo ? "is-invalid" : ""
            }`}
            value={tipo}
            onChange={(event) =>
              setTipo(event.target.value)
            }
          >
            <option value="">
              Selecione o tipo
            </option>

            <option value="Hardware">
              Hardware
            </option>

            <option value="Software">
              Software
            </option>

            <option value="Rede">
              Rede
            </option>

            <option value="Acesso">
              Acesso
            </option>
          </select>

          {erros.tipo && (
            <div className="invalid-feedback">
              {erros.tipo}
            </div>
          )}
        </div>


        <div className="mb-3">
          <label className="form-label">
            Descrição do Problema
          </label>

          <textarea
            className={`form-control ${
              erros.descricao ? "is-invalid" : ""
            }`}
            rows="4"
            value={descricao}
            onChange={(event) =>
              setDescricao(event.target.value)
            }
          ></textarea>

          {erros.descricao && (
            <div className="invalid-feedback">
              {erros.descricao}
            </div>
          )}
        </div>


        <div className="mb-3">
          <label className="form-label">
            Prioridade
          </label>

          <select
            className={`form-select ${
              erros.prioridade ? "is-invalid" : ""
            }`}
            value={prioridade}
            onChange={(event) =>
              setPrioridade(event.target.value)
            }
          >
            <option value="">
              Selecione a prioridade
            </option>

            <option value="Baixa">
              Baixa
            </option>

            <option value="Média">
              Média
            </option>

            <option value="Alta">
              Alta
            </option>
          </select>

          {erros.prioridade && (
            <div className="invalid-feedback">
              {erros.prioridade}
            </div>
          )}
        </div>


        <button
          type="submit"
          className="btn btn-primary"
          disabled={enviando}
        >
          {enviando ? "Enviando..." : "Abrir Chamado"}
        </button>

      </form>
    </div>
  );
}

export default FormChamado;