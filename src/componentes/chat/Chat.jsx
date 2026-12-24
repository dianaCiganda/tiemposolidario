import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import "../chat/Chat.css";

const ChatModal = ({ usuario, cerrar }) => {
  const usuarioLogueado = JSON.parse(
    localStorage.getItem("usuarioLogueado") || "{}"
  );
  const token = localStorage.getItem("token");

  const [texto, setTexto] = useState("");
  const [mensajes, setMensajes] = useState([]);
  const ref = useRef(null);

  const cargar = useCallback(async () => {
    if (!usuario || !usuarioLogueado?.id) return;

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
        throw new Error(await res.text());
      }

      const data = await res.json();

      const filtrados = data.filter(
        (m) =>
          (m.emisor.id === usuarioLogueado.id && m.receptor.id === usuario.id) ||
          (m.emisor.id === usuario.id && m.receptor.id === usuarioLogueado.id)
      );

      const ordenados = filtrados.sort(
        (a, b) => new Date(a.fecha) - new Date(b.fecha)
      );

      setMensajes(ordenados);

      setTimeout(() => {
        if (ref.current) {
          ref.current.scrollTop = ref.current.scrollHeight;
        }
      }, 50);
    } catch (err) {
      console.error("Error cargando mensajes:", err);
    }
  }, [usuario, usuarioLogueado?.id, token]);

  useEffect(() => {
    if (!usuario) return;
    cargar();
  }, [usuario, cargar]);

  const enviar = async () => {
    if (!texto.trim()) return;

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/mensajes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          emisorId: usuarioLogueado.id,
          receptorId: usuario.id,
          mensaje: texto.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      setTexto("");
      await cargar();
    } catch (error) {
      console.error("Error enviando mensaje:", error);
    }
  };

  if (!usuario) return null;

  return createPortal(
    <div
      className="chat-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) cerrar();
      }}
    >
      <div className="chat-box">
        <div className="chat-header">
          <div className="chat-user-info">
            <img
              src={
                usuario.foto?.trim()
                  ? usuario.foto
                  : "https://i.imgur.com/Xrl7lYV.png"
              }
              className="chat-user-img"
              alt={usuario.nombre}
            />
            <span>
              {usuario.nombre} {usuario.apellido || ""}
            </span>
          </div>

          <button
            type="button"
            className="chat-close"
            onClick={cerrar}
            aria-label="Cerrar chat"
          >
            ×
          </button>
        </div>

        <div className="chat-body" ref={ref}>
          {mensajes.length === 0 ? (
            <p className="chat-vacio">
              Todavía no hay mensajes. ¡Iniciá la conversación!
            </p>
          ) : (
            mensajes.map((m, i) => (
              <div
                key={m.id || i}
                className={`chat-msg ${
                  m.emisor.id === usuarioLogueado.id ? "yo" : "otro"
                }`}
              >
                {m.mensaje}
              </div>
            ))
          )}
        </div>

        <div className="chat-input-area">
          <input
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                enviar();
              }
            }}
            placeholder="Escribí un mensaje..."
          />

          <button type="button" onClick={enviar}>
            Enviar
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ChatModal;