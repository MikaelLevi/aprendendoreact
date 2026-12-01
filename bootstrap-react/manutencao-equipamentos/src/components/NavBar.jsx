function NavBar({ aba, setAba }) {
  return (
    <nav className="nav nav-tabs mb-4">
      <button
        className={`nav-link ${aba === "registro" ? "active" : ""}`}
        onClick={() => setAba("registro")}
      >
        Registro
      </button>

      <button
        className={`nav-link ${aba === "historico" ? "active" : ""}`}
        onClick={() => setAba("historico")}
      >
        Histórico
      </button>
    </nav>
  );
}

export default NavBar;