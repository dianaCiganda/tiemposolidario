import { useState, useEffect, useRef } from "react";
import "../chat/Chat.css";

const ChatModal = ({ email, cerrar }) => {
  const usuarioLogueado = JSON.parse(localStorage.getItem("usuarioLogueado"));
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const usuarioChat = usuarios.find((u) => u.email === email);

  const [texto, setTexto] = useState("");
  const [mensajes, setMensajes] = useState([]);
  const ref = useRef();

  useEffect(() => {
    cargar();
  }, [email]);

  useEffect(() => {
    const int = setInterval(cargar, 400);
    return () => clearInterval(int);
  }, []);

  const cargar = () => {
    const todos = JSON.parse(localStorage.getItem("mensajes")) || [];

    const propios = todos.filter(
      (m) =>
        (m.from === usuarioLogueado.email && m.to === email) ||
        (m.from === email && m.to === usuarioLogueado.email)
    );

    setMensajes(propios);

    // bajar scroll automáticamente
    setTimeout(() => {
      if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
    }, 100);
  };

  const enviar = () => {
    if (!texto.trim()) return;

    const todos = JSON.parse(localStorage.getItem("mensajes")) || [];

    todos.push({
      from: usuarioLogueado.email,
      to: email,
      mensaje: texto,
      fecha: Date.now(),
    });

    localStorage.setItem("mensajes", JSON.stringify(todos));
    setTexto("");
    cargar();
  };

  return (
    <div className="chat-overlay">
      <div className="chat-box">

        {/* HEADER */}
        <div className="chat-header">
          <div className="chat-user-info">
            <img
              src={
                usuarioChat?.fotoPreview ||
                usuarioChat?.foto ||
                "https://i.imgur.com/Xrl7lYV.png"
              }
              className="chat-user-img"
            />
            <span>{usuarioChat?.nombre}</span>
          </div>

          <button className="chat-close" onClick={cerrar}>×</button>
        </div>

        {/* MENSAJES */}
        <div className="chat-body" ref={ref}>
          {mensajes.map((m, i) => (
            <div
              key={i}
              className={`chat-msg ${m.from === usuarioLogueado.email ? "yo" : "otro"}`}
            >
              {m.mensaje}
            </div>
          ))}
        </div>

        {/* INPUT */}
        <div className="chat-input-area">
          <input
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Escribí un mensaje..."
          />
          <button onClick={enviar}>Enviar</button>
        </div>

      </div>
    </div>
  );
};

export default ChatModal;
