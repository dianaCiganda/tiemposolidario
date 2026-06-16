import React from "react";
import logo from "../assets/logo.png";
import "../stiles/Inicio.css";
import tiempoSolidario from "../videos/tiempoSolidario.mp4";
import Carrusel from "../componentes/Carrusel";
import AvatarGuia from "../componentes/avatar/Avatar_guia";

function Inicio() {

  const pasosInicio = [
    {
      selector: ".navbar-links",
      titulo: "¡Bienvenido a Tiempo Solidario!",
      mensaje:
        "Soy Sofía. Si ya tenés una cuenta podés iniciar sesión desde aquí. Si es tu primera vez, registrate para comenzar."
    },
    {
      selector: ".logo",
      titulo: "Nuestro logo",
      mensaje:
        "Este es el símbolo de Tiempo Solidario, una comunidad basada en el intercambio de tiempo y ayuda mutua."
    },
    {
      selector: ".carrusel-container",
      titulo: "Carrusel",
      mensaje:
        "Aquí encontrarás imágenes destacadas que representan nuestros valores y las experiencias de la comunidad."
    },
    {
      selector: ".descripcion",
      titulo: "Nuestra misión",
      mensaje:
        "Tiempo Solidario promueve el intercambio de habilidades y tiempo para fortalecer los lazos humanos."
    },
    {
      selector: ".video",
      titulo: "Video institucional",
      mensaje:
        "Te invito a ver este video para comprender mejor cómo funciona nuestra plataforma."
    },
    {
      selector: ".navbar",
      titulo: "Comenzar",
      mensaje:
        "Ahora ya conocés la plataforma. Registrate o iniciá sesión para empezar a compartir tu tiempo."
    }
  ];

  return (
    <>
      <section className="tiempo-solidario">
        <div className="contenido">

          <img
            src={logo}
            alt="Logo Tiempo Solidario"
            className="logo"
          />

          <div className="carrusel-container">
            <Carrusel />
          </div>

          <p className="descripcion">
            En <strong>Tiempo Solidario</strong> creemos que cada acto,
            por pequeño que parezca, tiene el poder de transformar vidas.

            <br /><br />

            Aquí, cada persona es importante. Cada hora ofrecida,
            cada habilidad compartida crea un impacto real.

            <br /><br />

            Tiempo Solidario es un espacio donde podés dar y recibir.

            <br /><br />

            <strong>
              Porque cuando compartimos tiempo,
              compartimos vida.
            </strong>
          </p>

          <video
            autoPlay
            muted
            controls
            className="video"
            src={tiempoSolidario}
          />

        </div>
      </section>

      <AvatarGuia pasos={pasosInicio} />
    </>
  );
}

export default Inicio;