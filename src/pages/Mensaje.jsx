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
    
    // fultra los mensajes donde participe el usuario logueado
    const mensajesDelUsuario = mensajes.filter(
      (m) =>
        m.from === usuarioLogueado.email ||
        m.to === usuarioLogueado.email
    );
//declaramos un objeto vacio para guardar los chats
    const chats = {};

    mensajesDelUsuario.forEach((m) => { //recorre los mensajes
      const otro = m.from === usuarioLogueado.email ? m.to : m.from;

      if (!chats[otro] || chats[otro].fecha < m.fecha) {
        chats[otro] = { //detecta quien es la otra persona
          email: otro,
          ultimoMensaje: m.mensaje,
          fecha: m.fecha,
        };
      }
    });

    setHistorial(Object.values(chats).sort((a, b) => b.fecha - a.fecha));
  }, []); //actualiza el historial y ordena los mensajes por fecha y los guarda

  return (
    <div className="mensajes-lista-container">
      <h2>Mensajes</h2>

      {historial.length === 0 ? ( // recorre el historial de mensajes, si el largo del arreglo es =0 no hay mensaje
        <p className="sin-chats">No tenés chats todavía.</p>
      ) : (
        historial.map((c, i) => { //recorre cada item del historial y un index. Usa un index para la key
          const user = usuarios.find((u) => u.email === c.email);//find, hace una comparacion logica y busca en el  arreglo el primer elemento que conincida con la condicion

          return (
            <div
              className="chat-item"
              key={i}
              onClick={() => setChatActivo(c.email)}
            >
              <img
                src={ //carga una que suba el usuario o una por defecto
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

      {/*chat modal o emergente*/}
      {chatActivo && (
        <ChatModal email={chatActivo} cerrar={() => setChatActivo(null)} />
      )}
    </div>
  );
};

export default MensajesLista;
