import React from 'react';

export default function Defeitos({ defect, onRegister }) {
  return (
    <div className="defect-item">
      <span className="defect-label">
        {defect.title} - <strong>{defect.count}</strong>
      </span>
      <button
        type="button"
        className="register-btn"
        onClick={() => onRegister(defect.id)}
      >
        Registrar
      </button>
    </div>
  );
}