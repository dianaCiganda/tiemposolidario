import { useState } from "react";
import ChatModal from "../componentes/chat/Chat";
import "../stiles/Matcheo.css";

const Matcheo = () => {
  const usuarioLogueado = JSON.parse(localStorage.getItem("usuarioLogueado"));
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  // Filtrar al usuario logueado
  const usuariosFiltradosInicial = usuarios.filter(
    (u) => u.email !== usuarioLogueado.email
  );

  const [indexActual, setIndexActual] = useState(0);
  const [chatActivo, setChatActivo] = useState(null);

  const usuarioActual = usuariosFiltradosInicial[indexActual];

  // 🔥 DESCARTAR USUARIO → pasa al siguiente
  const descartar = () => {
    if (indexActual < usuariosFiltradosInicial.length - 1) {
      setIndexActual(indexActual + 1);
    } else {
      setIndexActual(null); // No hay más usuarios
    }
  };

  if (!usuarioActual) {
    return <h2 className="sin-matches">No hay más personas para mostrar</h2>;
  }

  return (
    <div className="matcheo-container">

      <h2>Personas para conectar</h2>

      <div className="match-card">

        {/* FOTO */}
        <img
          src={usuarioActual.fotoPreview || usuarioActual.foto || "https://i.imgur.com/Xrl7lYV.png"}
          className="match-foto"
          alt={usuarioActual.nombre}
        />

        {/* NOMBRE */}
        <h3>{usuarioActual.nombre} {usuarioActual.apellido}</h3>

        {/* ACERCA DE MI */}
        {usuarioActual.acercaDe && (
          <p className="match-about">{usuarioActual.acercaDe}</p>
        )}

        {/* CURSOS */}
        {usuarioActual.cursos && usuarioActual.cursos.length > 0 && (
          <div className="match-cursos">
            <h4>Cursos que dicta:</h4>
            <ul>
              {usuarioActual.cursos.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Botones */}
        <div className="match-buttons">
          <button className="btn-descartar" onClick={descartar}>
            Descartar
          </button>

          <button
            className="btn-contactar"
            onClick={() => setChatActivo(usuarioActual.email)}
          >
            Contactar
          </button>
        </div>

      </div>

      {/* CHAT MODAL */}
      {chatActivo && (
        <ChatModal email={chatActivo} cerrar={() => setChatActivo(null)} />
      )}
    </div>
  );
};

export default Matcheo;
