import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import "../stiles/Contacto.css";

const Contacto = () => {
  const [formData, setFormData] = useState({ //formdata te guarda las propiedades del form, es un objeto que tiene las propiedades 
    //formulario en forma de objeto con los siguientes campos en vacio
    nombre: "",
    correo: "",
    mensaje: "",
  });
  
  useEffect(() => {
    const datosGuardados = JSON.parse(localStorage.getItem("contactoForm"));//guarda los datos en la localStorage
    if (datosGuardados) {
      setFormData(datosGuardados);}//actualiza datos guardados
  }, []);

  useEffect(() => {//guarda el formulario actualizado en la localStorage
    localStorage.setItem("contactoForm", JSON.stringify(formData));
  }, [formData]); // el usse se va a cargar las veces que se cargue y no refrescar la pagina constantemente
  const handleChange = (e) => {//actualiza el formulario en memoria. Va cambiando a medida que ingresamos datos.
    setFormData({
      ...formData, //los 3 puntos agrega el nombre, correo, mensaje
      [e.target.name]: e.target.value,
    });//e.target.name (nombre, correo, mensaje), el value es el valor que va tomando el imput
    console.log(formData);
    
  };
  const handleSubmit = (e) => {//funcion manejadora para enviar
    e.preventDefault();//evita que se refresque la pag al enviar
  
    if (!formData.nombre || !formData.correo || !formData.mensaje) {
      Swal.fire({
        icon: "warning",
        title: "Campos incompletos",
        text: "Por favor completa todos los campos antes de enviar.",
      });
      return;
    }
  
    Swal.fire({
      icon: "success",
      title: "Mensaje enviado",
      text: "Gracias por tu mensaje. Nos pondremos en contacto pronto.",
    });

    setFormData({ nombre: "", correo: "", mensaje: "" });
    //una vez enviado el mensaje, vacia los campos 
  };
  return (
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
              placeholder="Escribe tu mensaje aquí..."
              rows="5"
            />
          </div>
          <button type="submit" className="btn-enviar">
            Enviar mensaje
          </button>
        </form>
      </div>
    </section>
  );
};
export default Contacto;
