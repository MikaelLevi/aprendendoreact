import { useState } from "react";

function FormManutencao({ adicionarManutencao, manutencoes }) {
  const [equipamento, setEquipamento] = useState("");
  const [tipo, setTipo] = useState("");
  const [responsavel, setResponsavel] = useState("");
  const [descricao, setDescricao] = useState("");

  const [erros, setErros] = useState({});

  function validar() {
    const novosErros = {};

    if (equipamento.trim().length < 3) {
      novosErros.equipamento =
        "O equipamento deve ter no mínimo 3 caracteres.";
    }

    if (tipo === "") {
      novosErros.tipo = "Escolha o tipo de manutenção.";
    }

    if (responsavel.trim().length < 3) {
      novosErros.responsavel =
        "O responsável deve ter no mínimo 3 caracteres.";
    }

    if (descricao.trim().length < 10) {
      novosErros.descricao =
        "A descrição deve ter no mínimo 10 caracteres.";
    }

    return novosErros;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const novosErros = validar();

    setErros(novosErros);

    if (Object.keys(novosErros).length === 0) {
      const novaManutencao = {
        equipamento: equipamento,
        tipo: tipo,
        responsavel: responsavel,
        descricao: descricao
      };

      adicionarManutencao(novaManutencao);

      setEquipamento("");
      setTipo("");
      setResponsavel("");
      setDescricao("");
      setErros({});
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">Equipamento</label>

            <input
              type="text"
              className={`form-control ${
                erros.equipamento ? "is-invalid" : ""
              }`}
              value={equipamento}
              onChange={(e) => setEquipamento(e.target.value)}
            />

            {erros.equipamento && (
              <div className="invalid-feedback">
                {erros.equipamento}
              </div>
            )}
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Tipo de manutenção</label>

            <select
              className={`form-select ${erros.tipo ? "is-invalid" : ""}`}
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
            >
              <option value="">Selecione o tipo</option>
              <option value="Preventiva">Preventiva</option>
              <option value="Corretiva">Corretiva</option>
              <option value="Preditiva">Preditiva</option>
            </select>

            {erros.tipo && (
              <div className="invalid-feedback">
                {erros.tipo}
              </div>
            )}
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Responsável técnico</label>

            <input
              type="text"
              className={`form-control ${
                erros.responsavel ? "is-invalid" : ""
              }`}
              value={responsavel}
              onChange={(e) => setResponsavel(e.target.value)}
            />

            {erros.responsavel && (
              <div className="invalid-feedback">
                {erros.responsavel}
              </div>
            )}
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">
              Descrição do problema/serviço
            </label>

            <textarea
              className={`form-control ${
                erros.descricao ? "is-invalid" : ""
              }`}
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
            ></textarea>

            {erros.descricao && (
              <div className="invalid-feedback">
                {erros.descricao}
              </div>
            )}
          </div>
        </div>

        <button type="submit" className="btn btn-primary">
          Registrar manutenção
        </button>
      </form>

      <hr className="my-4" />

      <h2>Manutenções registradas</h2>

      <div className="table-responsive">
        <table className="table table-striped align-middle">
          <thead>
            <tr>
              <th>Equipamento</th>
              <th>Tipo</th>
              <th>Responsável</th>
              <th>Descrição</th>
            </tr>
          </thead>

          <tbody>
            {manutencoes.map((manutencao, index) => (
              <tr key={index}>
                <td>{manutencao.equipamento}</td>
                <td>{manutencao.tipo}</td>
                <td>{manutencao.responsavel}</td>
                <td>{manutencao.descricao}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default FormManutencao;