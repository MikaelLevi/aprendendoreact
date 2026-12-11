import React, { useState } from 'react';
import Defeitos from './defeitos';

const INITIAL_DEFECTS = [
  { id: 1, title: 'Risco na superfície', count: 0 },
  { id: 2, title: 'Dimensão fora do padrão', count: 0 },
  { id: 3, title: 'Peça trincada', count: 0 },
];

export default function ListaDefeitos() {
  const [defects, setDefects] = useState(INITIAL_DEFECTS);

  function handleRegister(defectId) {
    setDefects((prevDefects) =>
      prevDefects.map((item) =>
        item.id === defectId ? { ...item, count: item.count + 1 } : item
      )
    );
  }

  function handleReset() {
    setDefects((prevDefects) =>
      prevDefects.map((item) => ({ ...item, count: 0 }))
    );
  }

  const totalDefects = defects.reduce((acc, item) => acc + item.count, 0);

  return (
    <section className="defect-panel">
      <div className="defect-list">
        {defects.map((defect) => (
          <Defeitos
            key={defect.id}
            defect={defect}
            onRegister={handleRegister}
          />
        ))}
      </div>

      <div className="defect-footer">
        <p className="defect-summary">
          {totalDefects === 0
            ? 'Nenhum defeito registrado até o momento.'
            : `Total de defeitos registrados: ${totalDefects}`}
        </p>

        {totalDefects > 0 && (
          <button
            type="button"
            className="reset-btn"
            onClick={handleReset}
          >
            Zerar contadores
          </button>
        )}
      </div>
    </section>
  );
}