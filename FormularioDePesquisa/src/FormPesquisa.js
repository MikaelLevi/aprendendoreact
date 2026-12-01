import { useState } from 'react';

function FormPesquisa() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [satisfacao, setSatisfacao] = useState('neutro');
  const [comentario, setComentario] = useState('');
  const [aceiteTermos, setAceiteTermos] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    console.log('Nome:', nome);
    console.log('E-mail:', email);
    console.log('Satisfação:', satisfacao);
    console.log('Comentário:', comentario);
    console.log('Aceitou os termos:', aceiteTermos);

    setNome('');
    setEmail('');
    setSatisfacao('neutro');
    setComentario('');
    setAceiteTermos(false);
  }

  return (
    <form className="form-pesquisa" onSubmit={handleSubmit}>
      <h2>Pesquisa de Satisfação</h2>

      <label>Nome:</label>
      <input
        type="text"
        value={nome}
        onChange={(event) => setNome(event.target.value)}
      />

      <label>E-mail:</label>
      <input
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />

      <p>Nível de satisfação:</p>

      <label>
        <input
          type="radio"
          name="satisfacao"
          value="insatisfeito"
          checked={satisfacao === 'insatisfeito'}
          onChange={(event) => setSatisfacao(event.target.value)}
        />
        Insatisfeito
      </label>

      <label>
        <input
          type="radio"
          name="satisfacao"
          value="neutro"
          checked={satisfacao === 'neutro'}
          onChange={(event) => setSatisfacao(event.target.value)}
        />
        Neutro
      </label>

      <label>
        <input
          type="radio"
          name="satisfacao"
          value="satisfeito"
          checked={satisfacao === 'satisfeito'}
          onChange={(event) => setSatisfacao(event.target.value)}
        />
        Satisfeito
      </label>

      <label>Comentário:</label>
      <textarea
        value={comentario}
        onChange={(event) => setComentario(event.target.value)}
      />

      <label className="termos">
        <input
          type="checkbox"
          checked={aceiteTermos}
          onChange={(event) => setAceiteTermos(event.target.checked)}
        />
        Aceito os termos de privacidade
      </label>

      <input
        type="submit"
        value="Enviar Pesquisa"
        disabled={!aceiteTermos}
      />
    </form>
  );
}

export default FormPesquisa;