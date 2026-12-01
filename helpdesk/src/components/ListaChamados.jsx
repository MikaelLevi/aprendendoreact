import React from "react";

function ListaChamados({ chamados, loading }) {
  if (loading) {
    return (
      <div className="container mt-4">
        <p>Carregando chamados...</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">
        Chamados Abertos
      </h2>

      {chamados.length === 0 ? (
        <p>Nenhum chamado aberto.</p>
      ) : (
        <div className="row">
          {chamados.map((chamado) => (
            <div className="col-md-6 mb-3" key={chamado.id}>
              <div className="card">
                <div className="card-body">

                  <h5 className="card-title">
                    {chamado.solicitante}
                  </h5>

                  <p className="card-text">
                    <strong>Setor:</strong> {chamado.setor}
                  </p>

                  <p className="card-text">
                    <strong>Tipo:</strong> {chamado.tipo}
                  </p>

                  <p className="card-text">
                    <strong>Descrição:</strong> {chamado.descricao}
                  </p>

                  <p className="card-text">
                    <strong>Prioridade:</strong>{" "}
                    {chamado.prioridade}
                  </p>

                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ListaChamados;