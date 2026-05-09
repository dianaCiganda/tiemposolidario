import { useEffect, useState } from "react";

import ChatModal from "../componentes/chat/Chat";

import "../stiles/Mensaje.css";

const MensajesLista = () => {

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
  // STATES
  // =========================

  const [historial, setHistorial] =
    useState([]);

  const [chatActivo, setChatActivo] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  // =========================
  // CARGAR MENSAJES
  // =========================

  useEffect(() => {

    const cargarMensajes =
      async () => {

        try {

          const response =
            await fetch(
              `http://localhost:3000/mensajes/${usuarioLogueado.id}`
            );

          if (!response.ok) {

            const errorText =
              await response.text();

            throw new Error(
              errorText
            );
          }

          const mensajes =
            await response.json();

          console.log(
            "MENSAJES:",
            mensajes
          );

          // =========================
          // ARMAR CHATS
          // =========================

          const chats = {};

          mensajes.forEach((m) => {

            // 🔥 DETECTAR OTRO USUARIO

            const otroUsuario =

              m.emisor.id ===
              usuarioLogueado.id

                ? m.receptor

                : m.emisor;

            // 🔥 GUARDAR ÚLTIMO MENSAJE

            if (

              !chats[otroUsuario.id]

              ||

              new Date(
                chats[
                  otroUsuario.id
                ].fecha
              )

              <

              new Date(
                m.fecha
              )
            ) {

              chats[
                otroUsuario.id
              ] = {

                usuario:
                  otroUsuario,

                ultimoMensaje:
                  m.mensaje,

                fecha:
                  m.fecha,
              };
            }
          });

          // =========================
          // ORDENAR POR FECHA
          // =========================

          const historialOrdenado =

            Object.values(chats)

              .sort(

                (a, b) =>

                  new Date(b.fecha)

                  -

                  new Date(a.fecha)
              );

          setHistorial(
            historialOrdenado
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

    cargarMensajes();

  }, []);

  // =========================
  // LOADING
  // =========================

  if (loading) {

    return (

      <p className="sin-chats">

        Cargando mensajes...

      </p>
    );
  }

  // =========================
  // ERROR
  // =========================

  if (error) {

    return (

      <p className="sin-chats">

        Error: {error}

      </p>
    );
  }

  // =========================
  // RENDER
  // =========================

  return (

    <div className="mensajes-lista-container">

      <h2>
        Mensajes
      </h2>

      {historial.length === 0 ? (

        <p className="sin-chats">

          No tenés chats todavía.

        </p>

      ) : (

        historial.map(
          (c, i) => (

            <div

              className="chat-item"

              key={i}

              onClick={() =>
                setChatActivo(
                  c.usuario
                )
              }
            >

              <img
                src={
                  c.usuario.foto &&
                  c.usuario.foto.trim() !== ""
                    ? c.usuario.foto
                    : "https://i.imgur.com/Xrl7lYV.png"
                }

                className="chat-item-foto"

                alt={
                  c.usuario.nombre
                }
              />

              <div className="chat-item-info">

                <div className="chat-item-nombre">

                  {c.usuario.nombre}

                </div>

                <div className="chat-item-msg">

                  {c.ultimoMensaje}

                </div>

              </div>

            </div>
          )
        )
      )}

      {/* 🔥 CHAT MODAL */}

      {chatActivo && (

        <ChatModal

          usuario={chatActivo}

          cerrar={() =>
            setChatActivo(null)
          }

        />
      )}

    </div>
  );
};

export default MensajesLista;