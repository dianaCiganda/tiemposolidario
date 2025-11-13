import React, { useState } from "react";
import "../stiles/Mensaje.css";
import pame from "../assets/pame.jpg";
import Footer from "../componentes/footer/Footer";
import Navbar from "../componentes/navbar/Navbar";



const Mensajes = () => {
  const [mensajes, setMensajes] = useState([
    { texto: "¡Hola! Vi tu perfil, ¿querés coordinar?", tipo: "recibido" },
    { texto: "¡Hola! Sí, claro 😁", tipo: "enviado" },
    { texto: "¿Tenés disponibilidad esta semana?", tipo: "recibido" },
    { texto: "El viernes puedo ✅", tipo: "enviado" },
  ]);

  const [nuevoMensaje, setNuevoMensaje] = useState("");

  const enviarMensaje = (e) => {
    e.preventDefault();
    if (nuevoMensaje.trim() === "") return;
    setMensajes([...mensajes, { texto: nuevoMensaje, tipo: "enviado" }]);
    setNuevoMensaje("");
  };

  return (
    <>
    <Navbar/>
       <div className="chat-wrapper">
      <div className="chat-card">
        <div className="chat-header">
          <img
            src={pame}
            alt="perfil"
            className="chat-foto"
          />
          <h3 className="chat-nombre">Pamela Tolosa</h3>
        </div>

        <div className="chat-mensajes">
          {mensajes.map((msg, index) => (
            <div
              key={index}
              className={`mensaje ${msg.tipo === "enviado" ? "enviado" : "recibido"}`}
            >
              {msg.texto}
            </div>
          ))}
        </div>

        <form className="chat-input" onSubmit={enviarMensaje}>
          <input
            type="text"
            placeholder="Escribí un mensaje..."
            value={nuevoMensaje}
            onChange={(e) => setNuevoMensaje(e.target.value)}
          />
          <button type="submit">Enviar</button>
        </form>
      </div>
    </div>
    <Footer/>
     </>
  );
};

export default Mensajes;
