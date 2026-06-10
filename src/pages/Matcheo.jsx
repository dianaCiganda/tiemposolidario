import { useEffect, useState } from "react";
import ChatModal from "../componentes/chat/Chat";
import "../stiles/Matcheo.css";

const Matcheo = () => {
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

  const usuarioLogueado =
    JSON.parse(
      localStorage.getItem(
        "usuarioLogueado"
      )
    );

  const token =
    localStorage.getItem("token");

  useEffect(() => {

    const cargarUsuarios =
      async () => {

        try {

          if (!usuarioLogueado) {

            throw new Error(
              "No hay usuario logueado"
            );
          }

          if (!usuarioLogueado.id) {

            throw new Error(
              "El usuario logueado no tiene un ID válido"
            );
          }

          const response =
            await fetch(
              "http://localhost:3000/usuarios",
              {
                headers: {
                  Authorization:
                    `Bearer ${token}`,
                  "Content-Type":
                    "application/json",
                },
              }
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

          console.log(
            "Usuario logueado:",
            usuarioLogueado
          );

          console.log(
            "Usuarios del backend:",
            usuariosBackend
          );

          const usuariosFiltrados =
            usuariosBackend.filter(
              (u) =>
                Number(u.id) !==
                Number(
                  usuarioLogueado.id
                )
            );

          setUsuarios(
            usuariosFiltrados
          );

          // Reiniciar el índice
          // cuando se cargan usuarios
          setIndexActual(0);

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

  }, [token]);

  const descartar = () => {

    // Evitar división por cero
    if (
      usuarios.length === 0
    ) {
      return;
    }

    // Volver a empezar
    // automáticamente
    setIndexActual(
      (prev) =>
        (prev + 1) %
        usuarios.length
    );
  };

  if (loading) {

    return (
      <h2 className="sin-matches">
        Cargando usuarios...
      </h2>
    );
  }

  if (error) {

    return (
      <h2 className="sin-matches">
        Error: {error}
      </h2>
    );
  }

  if (
    usuarios.length === 0
  ) {

    return (
      <h2 className="sin-matches">
        No hay otras personas para mostrar
      </h2>
    );
  }

  const usuarioActual =
    usuarios[indexActual];

  return (

    <div className="matcheo-container">

      <h2>
        Personas para conectar
      </h2>

      <div className="match-card">

        <img
          src={
            usuarioActual.foto &&
            usuarioActual.foto.trim() !== ""
              ? usuarioActual.foto
              : "https://i.imgur.com/Xrl7lYV.png"
          }
          className="match-foto"
          alt={
            usuarioActual.nombre
          }
        />

        <h3>
          {usuarioActual.nombre}{" "}
          {usuarioActual.apellido}
        </h3>

        {usuarioActual.acercaDeMi && (

          <p className="match-about">
            {
              usuarioActual.acercaDeMi
            }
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
                (
                  curso,
                  i
                ) => (

                  <li key={i}>
                    {
                      curso.nombre_curso
                    }
                  </li>

                )
              )}

            </ul>

          </div>

        )}

        <div className="match-buttons">

          <button
            className="btn-descartar"
            onClick={
              descartar
            }
          >
            Descartar
          </button>

          <button
            className="btn-contactar"
            onClick={() =>
              setChatActivo(
                usuarioActual
              )
            }
          >
            Contactar
          </button>

        </div>

      </div>

      {chatActivo && (

        <ChatModal
          usuario={
            chatActivo
          }
          cerrar={() =>
            setChatActivo(
              null
            )
          }
        />

      )}

    </div>

  );
};

export default Matcheo;