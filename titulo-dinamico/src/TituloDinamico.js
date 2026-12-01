import { useEffect, useState } from 'react';

function TituloDinamico() {
  const [texto, setTexto] = useState('');

  useEffect(() => {
    document.title = texto || 'Título Dinâmico';
  }, [texto]);

  function alterarTexto(event) {
    setTexto(event.target.value);
  }

  return (
    <div className="titulo-dinamico">
      <label htmlFor="texto">
        Digite um texto:
      </label>

      <input
        id="texto"
        type="text"
        value={texto}
        onChange={alterarTexto}
        placeholder="Digite aqui..."
      />

      <p>
        Texto digitado: <strong>{texto}</strong>
      </p>
    </div>
  );
}

export default TituloDinamico;