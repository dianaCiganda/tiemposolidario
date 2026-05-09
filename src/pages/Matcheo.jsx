import { useEffect, useState } from "react";
import ChatModal from "../componentes/chat/Chat";
import "../stiles/Matcheo.css";

const Matcheo = () => {

  // =========================
  // STATES
  // =========================

  const [usuarios, setUsuarios] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [indexActual, setIndexActual] =
    useState(0);

  const [chatActivo, setChatActivo] =
    useState(null);

  // =========================
  // USUARIO LOGUEADO
  // =========================

  const usuarioLogueado =
    JSON.parse(
      localStorage.getItem(
        "usuarioLogueado"
      )
    );

  // =========================
  // CARGAR USUARIOS
  // =========================

  useEffect(() => {

    const cargarUsuarios =
      async () => {

        try {

          const response =
            await fetch(
              "http://localhost:3000/usuarios"
            );

          if (!response.ok) {

            const errorText =
              await response.text();

            throw new Error(
              errorText
            );
          }

          const usuariosBackend =
            await response.json();

          // FILTRAR USUARIO LOGUEADO

          const usuariosFiltrados =
            usuariosBackend.filter(
              (u) =>
                u.id !==
                usuarioLogueado.id
            );

          setUsuarios(
            usuariosFiltrados
          );

        } catch (error) {

          console.error(error);

          setError(
            error.message
          );

        } finally {

          setLoading(false);
        }
      };

    cargarUsuarios();

  }, []);

  // =========================
  // USUARIO ACTUAL
  // =========================

  const usuarioActual =
    usuarios[indexActual];

  // =========================
  // DESCARTAR
  // =========================

  const descartar = () => {

    if (
      indexActual <
      usuarios.length - 1
    ) {

      setIndexActual(
        indexActual + 1
      );

    } else {

      setIndexActual(null);
    }
  };

  // =========================
  // LOADING
  // =========================

  if (loading) {

    return (
      <h2 className="sin-matches">
        Cargando usuarios...
      </h2>
    );
  }

  // =========================
  // ERROR
  // =========================

  if (error) {

    return (
      <h2 className="sin-matches">
        Error: {error}
      </h2>
    );
  }


  if (!usuarioActual) {

    return (
      <h2 className="sin-matches">
        No hay más personas para mostrar
      </h2>
    );
  }

  // =========================
  // RENDER
  // =========================

  return (

    <div className="matcheo-container">

      <h2>
        Personas para conectar
      </h2>

      <div className="match-card">

        <img
          src={
            usuarioActual.foto
              ? usuarioActual.foto
              : "https://i.imgur.com/Xrl7lYV.png"
          }
          className="match-foto"
          alt={usuarioActual.nombre}
        />

        <h3>
          {usuarioActual.nombre}{" "}
          {usuarioActual.apellido}
        </h3>

        {usuarioActual.acercaDeMi && (

          <p className="match-about">

            {usuarioActual.acercaDeMi}

          </p>
        )}

        {usuarioActual.cursos &&
          usuarioActual.cursos.length > 0 && (

            <div className="match-cursos">

              <h4>
                Cursos que dicta:
              </h4>

              <ul>

                {usuarioActual.cursos.map(
                  (curso, i) => (

                    <li key={i}>

                      {curso.nombre_curso}

                    </li>
                  )
                )}

              </ul>

            </div>
          )}

        <div className="match-buttons">

          <button
            className="btn-descartar"
            onClick={descartar}
          >
            Descartar
          </button>

          <button
            className="btn-contactar"
            onClick={() =>
              setChatActivo(usuarioActual)
            }

          >
            Contactar
          </button>

        </div>

      </div>

      {chatActivo && (
        <ChatModal
          usuario={chatActivo}
          cerrar={() => setChatActivo(null)}
        />
      )}

    </div>
  );
};

export default Matcheo;