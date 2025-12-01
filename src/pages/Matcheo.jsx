import { useState } from "react";
import ChatModal from "../componentes/chat/Chat";
import "../stiles/Matcheo.css";
//guarda el usuario logueado en la localstorage.Una vez guardado trae los demas usuarios
const Matcheo = () => {
  const usuarioLogueado = JSON.parse(localStorage.getItem("usuarioLogueado"));
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  // Filtrar al usuario logueado, ya que no tiene que aparecer en la tarjeta de matcheo
  const usuariosFiltradosInicial = usuarios.filter(
    (u) => u.email !== usuarioLogueado.email
  );

  const [indexActual, setIndexActual] = useState(0); //estado que guarda el indice que corresponde a la persona que aparece en la tarjeta
  const [chatActivo, setChatActivo] = useState(null); //el chat por defecto no se muestra, solo cuando se hace click

  const usuarioActual = usuariosFiltradosInicial[indexActual];

  // te pasa al siguiente usuario 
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

        
        <img
          src={usuarioActual.fotoPreview || usuarioActual.foto || "https://i.imgur.com/Xrl7lYV.png"}
          className="match-foto"
          alt={usuarioActual.nombre}
        />

        <h3>{usuarioActual.nombre} {usuarioActual.apellido}</h3>

        {/* descripcion de mi */}
        {usuarioActual.acercaDe && (
          <p className="match-about">{usuarioActual.acercaDe}</p>
        )}

        {/* cursos */}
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

      {/* chat modal o emergente */}
      {chatActivo && (
        <ChatModal email={chatActivo} cerrar={() => setChatActivo(null)} />
      )}
    </div>
  );
};

export default Matcheo;
