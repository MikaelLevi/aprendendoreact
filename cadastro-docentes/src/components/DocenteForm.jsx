import React, { useState } from "react";

function DocenteForm({
  docenteToEdit,
  handleAddDocente,
  handleUpdateDocente
}) {
  const [nome, setNome] = useState(
    docenteToEdit ? docenteToEdit.nome : ""
  );

  const [cpf, setCpf] = useState(
    docenteToEdit ? docenteToEdit.cpf : ""
  );

  const [formacao, setFormacao] = useState(
    docenteToEdit ? docenteToEdit.formacao : ""
  );

  const [emailInstitucional, setEmailInstitucional] = useState(
    docenteToEdit ? docenteToEdit.emailInstitucional : ""
  );

  const [emailParticular, setEmailParticular] = useState(
    docenteToEdit ? docenteToEdit.emailParticular : ""
  );

  const [telefone, setTelefone] = useState(
    docenteToEdit ? docenteToEdit.telefone : ""
  );

  const [endereco, setEndereco] = useState(
    docenteToEdit ? docenteToEdit.endereco : ""
  );

  const [numero, setNumero] = useState(
    docenteToEdit ? docenteToEdit.numero : ""
  );

  const [cidade, setCidade] = useState(
    docenteToEdit ? docenteToEdit.cidade : ""
  );

  const [cep, setCep] = useState(
    docenteToEdit ? docenteToEdit.cep : ""
  );

  const [uf, setUf] = useState(
    docenteToEdit ? docenteToEdit.uf : ""
  );

  const [erros, setErros] = useState({});

  function validar() {
    const novosErros = {};

    if (nome.length < 3) {
      novosErros.nome = "Nome deve ter pelo menos 3 caracteres.";
    }

    if (cpf.length !== 14) {
      novosErros.cpf = "CPF deve estar no formato correto.";
    }

    if (!formacao) {
      novosErros.formacao = "Informe a formação/área de atuação.";
    }

    if (!emailInstitucional.includes("@")) {
      novosErros.emailInstitucional =
        "Informe um email institucional válido.";
    }

    if (emailParticular && !emailParticular.includes("@")) {
      novosErros.emailParticular =
        "Informe um email particular válido.";
    }

    if (telefone.length !== 15) {
      novosErros.telefone =
        "Telefone deve estar no formato correto.";
    }

    if (!endereco) {
      novosErros.endereco = "Informe o endereço.";
    }

    if (!numero) {
      novosErros.numero = "Informe o número.";
    }

    if (!cidade) {
      novosErros.cidade = "Informe a cidade.";
    }

    if (cep.length !== 9) {
      novosErros.cep = "CEP deve estar no formato correto.";
    }

    if (!uf) {
      novosErros.uf = "Selecione o estado.";
    }

    return novosErros;
  }

  function aplicarMascaraCPF(valor) {
    valor = valor.replace(/\D/g, "");

    valor = valor.replace(
      /(\d{3})(\d)/,
      "$1.$2"
    );

    valor = valor.replace(
      /(\d{3})(\d)/,
      "$1.$2"
    );

    valor = valor.replace(
      /(\d{3})(\d{1,2})$/,
      "$1-$2"
    );

    return valor;
  }

  function aplicarMascaraTelefone(valor) {
    valor = valor.replace(/\D/g, "");

    valor = valor.replace(
      /(\d{2})(\d)/,
      "($1) $2"
    );

    valor = valor.replace(
      /(\d{5})(\d)/,
      "$1-$2"
    );

    return valor;
  }

  function aplicarMascaraCEP(valor) {
    valor = valor.replace(/\D/g, "");

    valor = valor.replace(
      /(\d{5})(\d)/,
      "$1-$2"
    );

    return valor;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const novosErros = validar();

    setErros(novosErros);

    if (Object.keys(novosErros).length > 0) {
      return;
    }

    const docente = {
      id: docenteToEdit
        ? docenteToEdit.id
        : Date.now(),

      nome,
      cpf,
      formacao,
      emailInstitucional,
      emailParticular,
      telefone,
      endereco,
      numero,
      cidade,
      cep,
      uf
    };

    if (docenteToEdit) {
      handleUpdateDocente(docente);
    } else {
      handleAddDocente(docente);
    }
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">
        {docenteToEdit
          ? "Alterar Docente"
          : "Cadastrar Novo Docente"}
      </h2>

      <form onSubmit={handleSubmit}>

        <fieldset className="border p-3 mb-4">
          <legend className="float-none w-auto px-2">
            Dados Pessoais
          </legend>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label>Nome Completo</label>

              <input
                type="text"
                className={`form-control ${
                  erros.nome ? "is-invalid" : ""
                }`}
                value={nome}
                onChange={(event) =>
                  setNome(event.target.value)
                }
              />

              {erros.nome && (
                <div className="invalid-feedback">
                  {erros.nome}
                </div>
              )}
            </div>

            <div className="col-md-6 mb-3">
              <label>CPF</label>

              <input
                type="text"
                maxLength="14"
                className={`form-control ${
                  erros.cpf ? "is-invalid" : ""
                }`}
                value={cpf}
                onChange={(event) =>
                  setCpf(
                    aplicarMascaraCPF(event.target.value)
                  )
                }
              />

              {erros.cpf && (
                <div className="invalid-feedback">
                  {erros.cpf}
                </div>
              )}
            </div>

            <div className="col-md-12 mb-3">
              <label>Formação/Área de Atuação</label>

              <input
                type="text"
                className={`form-control ${
                  erros.formacao ? "is-invalid" : ""
                }`}
                value={formacao}
                onChange={(event) =>
                  setFormacao(event.target.value)
                }
              />

              {erros.formacao && (
                <div className="invalid-feedback">
                  {erros.formacao}
                </div>
              )}
            </div>

          </div>
        </fieldset>


        <fieldset className="border p-3 mb-4">
          <legend className="float-none w-auto px-2">
            Contatos
          </legend>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label>Email Institucional</label>

              <input
                type="email"
                className={`form-control ${
                  erros.emailInstitucional
                    ? "is-invalid"
                    : ""
                }`}
                value={emailInstitucional}
                onChange={(event) =>
                  setEmailInstitucional(
                    event.target.value
                  )
                }
              />

              {erros.emailInstitucional && (
                <div className="invalid-feedback">
                  {erros.emailInstitucional}
                </div>
              )}
            </div>

            <div className="col-md-6 mb-3">
              <label>Email Particular</label>

              <input
                type="email"
                className={`form-control ${
                  erros.emailParticular
                    ? "is-invalid"
                    : ""
                }`}
                value={emailParticular}
                onChange={(event) =>
                  setEmailParticular(
                    event.target.value
                  )
                }
              />

              {erros.emailParticular && (
                <div className="invalid-feedback">
                  {erros.emailParticular}
                </div>
              )}
            </div>

            <div className="col-md-6 mb-3">
              <label>Telefone Celular</label>

              <input
                type="tel"
                maxLength="15"
                className={`form-control ${
                  erros.telefone ? "is-invalid" : ""
                }`}
                value={telefone}
                onChange={(event) =>
                  setTelefone(
                    aplicarMascaraTelefone(
                      event.target.value
                    )
                  )
                }
              />

              {erros.telefone && (
                <div className="invalid-feedback">
                  {erros.telefone}
                </div>
              )}
            </div>

          </div>
        </fieldset>


        <fieldset className="border p-3 mb-4">
          <legend className="float-none w-auto px-2">
            Endereço
          </legend>

          <div className="row">

            <div className="col-md-8 mb-3">
              <label>Endereço Residencial</label>

              <input
                type="text"
                className={`form-control ${
                  erros.endereco ? "is-invalid" : ""
                }`}
                value={endereco}
                onChange={(event) =>
                  setEndereco(event.target.value)
                }
              />

              {erros.endereco && (
                <div className="invalid-feedback">
                  {erros.endereco}
                </div>
              )}
            </div>

            <div className="col-md-4 mb-3">
              <label>Número</label>

              <input
                type="text"
                className={`form-control ${
                  erros.numero ? "is-invalid" : ""
                }`}
                value={numero}
                onChange={(event) =>
                  setNumero(event.target.value)
                }
              />

              {erros.numero && (
                <div className="invalid-feedback">
                  {erros.numero}
                </div>
              )}
            </div>

            <div className="col-md-6 mb-3">
              <label>Cidade</label>

              <input
                type="text"
                className={`form-control ${
                  erros.cidade ? "is-invalid" : ""
                }`}
                value={cidade}
                onChange={(event) =>
                  setCidade(event.target.value)
                }
              />

              {erros.cidade && (
                <div className="invalid-feedback">
                  {erros.cidade}
                </div>
              )}
            </div>

            <div className="col-md-3 mb-3">
              <label>CEP</label>

              <input
                type="text"
                maxLength="9"
                className={`form-control ${
                  erros.cep ? "is-invalid" : ""
                }`}
                value={cep}
                onChange={(event) =>
                  setCep(
                    aplicarMascaraCEP(
                      event.target.value
                    )
                  )
                }
              />

              {erros.cep && (
                <div className="invalid-feedback">
                  {erros.cep}
                </div>
              )}
            </div>

            <div className="col-md-3 mb-3">
              <label>UF</label>

              <select
                className={`form-select ${
                  erros.uf ? "is-invalid" : ""
                }`}
                value={uf}
                onChange={(event) =>
                  setUf(event.target.value)
                }
              >
                <option value="">
                  Selecione
                </option>

                <option value="AC">AC</option>
                <option value="AL">AL</option>
                <option value="AP">AP</option>
                <option value="AM">AM</option>
                <option value="BA">BA</option>
                <option value="CE">CE</option>
                <option value="DF">DF</option>
                <option value="ES">ES</option>
                <option value="GO">GO</option>
                <option value="MA">MA</option>
                <option value="MT">MT</option>
                <option value="MS">MS</option>
                <option value="MG">MG</option>
                <option value="PA">PA</option>
                <option value="PB">PB</option>
                <option value="PR">PR</option>
                <option value="PE">PE</option>
                <option value="PI">PI</option>
                <option value="RJ">RJ</option>
                <option value="RN">RN</option>
                <option value="RS">RS</option>
                <option value="RO">RO</option>
                <option value="RR">RR</option>
                <option value="SC">SC</option>
                <option value="SP">SP</option>
                <option value="SE">SE</option>
                <option value="TO">TO</option>
              </select>

              {erros.uf && (
                <div className="invalid-feedback">
                  {erros.uf}
                </div>
              )}
            </div>

          </div>
        </fieldset>

        <button
          type="submit"
          className="btn btn-primary mb-5"
        >
          {docenteToEdit
            ? "Alterar Docente"
            : "Cadastrar Docente"}
        </button>

      </form>
    </div>
  );
}

export default DocenteForm;