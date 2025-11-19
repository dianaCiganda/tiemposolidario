import { useEffect, useState } from "react";
import ChatModal from "../componentes/chat/Chat";
import "../stiles/Mensaje.css";

const MensajesLista = () => {
  const usuarioLogueado = JSON.parse(localStorage.getItem("usuarioLogueado"));
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const mensajes = JSON.parse(localStorage.getItem("mensajes")) || [];

  const [historial, setHistorial] = useState([]);
  const [chatActivo, setChatActivo] = useState(null);

  useEffect(() => {
    const chats = {};

    mensajes.forEach((m) => {
      const otro = m.from === usuarioLogueado.email ? m.to : m.from;

      if (!chats[otro] || chats[otro].fecha < m.fecha) {
        chats[otro] = {
          email: otro,
          ultimoMensaje: m.mensaje,
          fecha: m.fecha,
        };
      }
    });

    setHistorial(Object.values(chats).sort((a, b) => b.fecha - a.fecha));
  }, []);

  return (
    <div className="mensajes-lista-container">
      <h2>Mensajes</h2>

      {historial.length === 0 ? (
        <p className="sin-chats">No tenés chats todavía.</p>
      ) : (
        historial.map((c, i) => {
          const user = usuarios.find((u) => u.email === c.email);

          return (
            <div
              className="chat-item"
              key={i}
              onClick={() => setChatActivo(c.email)}
            >
              <img
                src={
                  user?.fotoPreview ||
                  user?.foto ||
                  "https://i.imgur.com/Xrl7lYV.png"
                }
                className="chat-item-foto"
              />

              <div className="chat-item-info">
                <div className="chat-item-nombre">{user?.nombre || c.email}</div>
                <div className="chat-item-msg">{c.ultimoMensaje}</div>
              </div>
            </div>
          );
        })
      )}

      {/* MODAL DEL CHAT */}
      {chatActivo && (
        <ChatModal email={chatActivo} cerrar={() => setChatActivo(null)} />
      )}
    </div>
  );
};

export default MensajesLista;
