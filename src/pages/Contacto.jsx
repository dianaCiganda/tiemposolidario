import React, { useState } from "react";
import "../stiles/Contacto.css";
import Footer from "../componentes/footer/Footer";

const Contacto = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    mensaje: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Gracias por tu mensaje. Nos pondremos en contacto pronto.");
    setFormData({ nombre: "", correo: "", mensaje: "" });
  };

  return (
    <>
       <section className="contact-section">
      <div className="contact-container">
        <h2>Contáctanos</h2>
        <p>
          En <strong>Tiempo Solidario</strong> queremos escucharte. 
          Si tienes dudas, ideas o deseas colaborar, envíanos un mensaje.
        </p>

        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            <label htmlFor="nombre">Nombre</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              required
              placeholder="Tu nombre"
            />
          </div>

          <div className="form-group">
            <label htmlFor="correo">Correo electrónico</label>
            <input
              type="email"
              id="correo"
              name="correo"
              value={formData.correo}
              onChange={handleChange}
              required
              placeholder="tucorreo@ejemplo.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="mensaje">Mensaje</label>
            <textarea
              id="mensaje"
              name="mensaje"
              value={formData.mensaje}
              onChange={handleChange}
              required
              placeholder="Escribe tu mensaje aquí..."
              rows="5"
            />
          </div>

          <button type="submit" className="btn-enviar">Enviar mensaje</button>
        </form>
      </div>
    </section>
    <Footer/>
      </>
  );
};

export default Contacto;
