import { useState, useEffect, useRef } from "react";
import "../chat/Chat.css";

const ChatModal = ({ email, cerrar }) => { //recibe 2 prompts, uno es el email y otro cerrar porque es una ventana emergente. Estos dos prompts se pasan en Mensaje.jsx
  const usuarioLogueado = JSON.parse(localStorage.getItem("usuarioLogueado")); // guarda el usuario logueado en la localStorage.
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];//trae los usuarios de la localStorage o un arreglo vacio si no existieran.
  const usuarioChat = usuarios.find((u) => u.email === email);//devuelve el elemento que coincide con la comparacion. Guarda en usuarioChat el email del usuario actual 

  const [texto, setTexto] = useState(""); //texto del chat en principio vacio
  const [mensajes, setMensajes] = useState([]);// mensajes del chat en principio como un arreglo vacio.
  const ref = useRef();//aqui guardamos un valor que no cambia entre renderizados.

  useEffect(() => {//es un hook de react que sirve para ejecutar codigo cuando el componente se monta, se actualiza, y se desmonta. 
    cargar();
  }, [email]);//es un array de dependencia. Si esta vacio se ejecuta solo una vez, sino cada vez que la variable cambia.

  useEffect(() => {
    const int = setInterval(cargar, 400);//llama a la funcion cargar en un determinado tiempo
    return () => clearInterval(int);//detiene el intervalo
  }, []);//Este bloque se ejecuta una vez porque el array de dependencia esta vacio

  const cargar = () => {
    const todos = JSON.parse(localStorage.getItem("mensajes")) || []; //guarda en la localStorage

    const propios = todos.filter(
      (m) =>
        (m.from === usuarioLogueado.email && m.to === email) ||
        (m.from === email && m.to === usuarioLogueado.email)
    );//filtra los mensajes del usuario logueado y la otra persona. "From" es la clave del objeto y se refiere a quien envia y "to" es otra clave y es hacia quien se envia.

    setMensajes(propios);//actualiza estado de los mensajes (tanto del usuario logueado como de la otra persona).

    setTimeout(() => {
      if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
    }, 100);//scroll automatico al enviar mensajes
  };

  const enviar = () => {
    if (!texto.trim()) return;//si no hay texto sale. El trim trunca los espacios en blanco adelante y atras del texto

    const todos = JSON.parse(localStorage.getItem("mensajes")) || [];//guarda los mensajes en la localStorage.

    todos.push({ //a todos los mensajes guardados le agrega estas propiedades
      from: usuarioLogueado.email,
      to: email,
      mensaje: texto,
      fecha: Date.now(),//fecha actual automatica
    });

    localStorage.setItem("mensajes", JSON.stringify(todos));
    setTexto("");
    cargar();
    console.log(todos);
    
  };

  return (
    <div className="chat-overlay">
      <div className="chat-box">

        <div className="chat-header">
          <div className="chat-user-info">
            <img
              src={//muestra la foto cargada, sino muestra una de la web por defecto (operador ternario es el signo de pregunta)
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
