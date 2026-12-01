function TabelaManutencoes({ manutencoes }) {
  function classeBadge(tipo) {
    if (tipo === "Preventiva") {
      return "badge bg-success";
    }

    if (tipo === "Corretiva") {
      return "badge bg-danger";
    }

    if (tipo === "Preditiva") {
      return "badge bg-primary";
    }

    return "badge bg-secondary";
  }

  return (
    <div>
      <h2>Histórico de Manutenções</h2>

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

                <td>
                  <span className={classeBadge(manutencao.tipo)}>
                    {manutencao.tipo}
                  </span>
                </td>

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

export default TabelaManutencoes;