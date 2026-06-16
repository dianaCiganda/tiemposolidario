import { useState, useEffect, useRef } from "react";
import "../chat/Chat.css";

const ChatModal = ({ usuario, cerrar }) => {

  const usuarioLogueado = JSON.parse(
    localStorage.getItem("usuarioLogueado")
  );

  const token =
    localStorage.getItem("token");

  const [texto, setTexto] =
    useState("");

  const [mensajes, setMensajes] =
    useState([]);

  const ref = useRef();

  useEffect(() => {

    if (!usuario) return;

    cargar();

  }, [usuario]);

  const cargar = async () => {

    if (!usuario) return;

    try {

      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/mensajes/${usuarioLogueado.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) {
        throw new Error(
          await res.text()
        );
      }

      const data =
        await res.json();

      const filtrados =
        data.filter(
          (m) =>
            (
              m.emisor.id ===
                usuarioLogueado.id &&
              m.receptor.id ===
                usuario.id
            ) ||
            (
              m.emisor.id ===
                usuario.id &&
              m.receptor.id ===
                usuarioLogueado.id
            )
        );

      const ordenados =
        filtrados.sort(
          (a, b) =>
            new Date(a.fecha) -
            new Date(b.fecha)
        );

      setMensajes(
        ordenados
      );

      setTimeout(() => {

        if (ref.current) {

          ref.current.scrollTop =
            ref.current.scrollHeight;
        }

      }, 50);

    } catch (err) {

      console.error(
        "Error cargando mensajes:",
        err
      );
    }
  };

  const enviar = async () => {

    if (!texto.trim()) return;

    try {

      const response =
        await fetch(
          `${import.meta.env.VITE_API_URL}/mensajes`,
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
              Authorization:
                `Bearer ${token}`,
            },
            body: JSON.stringify({
              emisorId:
                usuarioLogueado.id,
              receptorId:
                usuario.id,
              mensaje: texto,
            }),
          }
        );

      if (!response.ok) {

        throw new Error(
          await response.text()
        );
      }

      setTexto("");

      await cargar();

    } catch (error) {

      console.error(
        "Error enviando mensaje:",
        error
      );
    }
  };

  if (!usuario) return null;

  return (

    <div className="chat-overlay">

      <div className="chat-box">

        <div className="chat-header">

          <div className="chat-user-info">

            <img
              src={
                usuario.foto ||
                "https://i.imgur.com/Xrl7lYV.png"
              }
              className="chat-user-img"
              alt="foto"
            />

            <span>
              {usuario.nombre}
            </span>

          </div>

          <button
            className="chat-close"
            onClick={cerrar}
          >
            ×
          </button>

        </div>

        <div
          className="chat-body"
          ref={ref}
        >

          {mensajes.map(
            (m, i) => (

              <div
                key={i}
                className={`chat-msg ${
                  m.emisor.id ===
                  usuarioLogueado.id
                    ? "yo"
                    : "otro"
                }`}
              >

                {m.mensaje}

              </div>
            )
          )}

        </div>

        <div className="chat-input-area">

          <input
            value={texto}
            onChange={(e) =>
              setTexto(
                e.target.value
              )
            }
            placeholder="Escribí un mensaje..."
          />

          <button
            onClick={enviar}
          >
            Enviar
          </button>

        </div>

      </div>

    </div>
  );
};

export default ChatModal;