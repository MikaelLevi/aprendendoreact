import React from "react";

function ListDocentes({
  docentes,
  handleEditDocente,
  handleDeleteDocente
}) {
  return (
    <div className="container mt-4">

      <h2 className="mb-4">
        Lista de Docentes
      </h2>

      {docentes.length === 0 ? (
        <div className="alert alert-info">
          Nenhum docente cadastrado.
        </div>
      ) : (
        <div className="table-responsive">

          <table className="table table-bordered table-striped">

            <thead className="table-primary">
              <tr>
                <th>Nome</th>
                <th>Formação</th>
                <th>Email Institucional</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {docentes.map((docente) => (
                <tr key={docente.id}>

                  <td>{docente.nome}</td>

                  <td>{docente.formacao}</td>

                  <td>{docente.emailInstitucional}</td>

                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() =>
                        handleEditDocente(docente)
                      }
                    >
                      Alterar
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        handleDeleteDocente(docente.id)
                      }
                    >
                      Remover
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>

        </div>
      )}

    </div>
  );
}

export default ListDocentes;