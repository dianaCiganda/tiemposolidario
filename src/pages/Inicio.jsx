import React from "react";
import { useNavigate, Link, UNSAFE_createClientRoutesWithHMRRevalidationOptOut } from "react-router-dom";
import logo from "../assets/logo.png";
import manos from "../assets/manosUnidas.jpg";
import "../stiles/Inicio.css";
import tiempoSolidario from "../videos/tiempoSolidario.mp4";
import Carrusel from "../componentes/Carrusel";

function Inicio() {
//este componente tiene un navabar especifico con inicio de sesion y registrarse
  return (
    <>
      <section className="tiempo-solidario"> 
        <div className="contenido">
          <img src={logo} alt="Logo Tiempo Solidario" className="logo" />
    <Carrusel/>

          <p>
  En <strong>Tiempo Solidario</strong> creemos que cada acto, por pequeño que parezca,
  tiene el poder de transformar vidas. Vivimos en un mundo donde el tiempo es uno
  de los regalos más valiosos, y cuando alguien decide compartirlo, nace una red
  de apoyo que crece, inspira y genera nuevas oportunidades.
  <br /><br />
  Aquí, cada persona es importante. Cada hora ofrecida, cada habilidad compartida,
  cada gesto de ayuda crea un impacto real. No se trata de dinero, se trata de
  <strong>conexión humana, empatía y colaboración</strong>.
  <br /><br />
  Tiempo Solidario es un espacio donde podés dar y recibir. Donde tus talentos se
  vuelven herramientas para acompañar a otros, y donde vos también podés encontrar
  el apoyo que necesitás. Creemos en una comunidad que se construye desde el
  respeto, la confianza y la voluntad de crecer juntos.
  <br /><br />
  Bienvenid@ a esta experiencia de intercambio humano donde cada minuto cuenta.
  <strong>Porque cuando compartimos tiempo, compartimos vida.</strong>
</p>


          <video  autoPlay muted controls className="video" src={tiempoSolidario}></video>
        </div>
      </section>
    </>
  );
}

export default Inicio;
