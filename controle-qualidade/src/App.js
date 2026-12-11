import React from 'react';
import ListaDefeitos from './components/listaDefeitos';
import './App.css';

export default function App() {
  return (
    <main className="app-container">
      <h1>Controle de Defeitos - Linha de Produção</h1>
      <ListaDefeitos />
    </main>
  );
}