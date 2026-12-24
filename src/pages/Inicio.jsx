import React from "react";
import logo from "../assets/logo.png";
import "../stiles/Inicio.css";
import tiempoSolidario from "../videos/Tiempo_Solidario.mp4";
import Carrusel from "../componentes/Carrusel";
import AvatarGuia from "../componentes/avatar/Avatar_guia";

const PASOS_INICIO = [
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

const PILARES = [
  {
    tag: "Impacto",
    num: "01",
    titulo: "Pequeños actos, grandes cambios",
    texto:
      "En Tiempo Solidario creemos que cada acto, por pequeño que parezca, tiene el poder de transformar vidas."
  },
  {
    tag: "Comunidad",
    num: "02",
    titulo: "Cada hora cuenta",
    texto:
      "Aquí, cada persona es importante. Cada hora ofrecida y cada habilidad compartida crea un impacto real."
  },
  {
    tag: "Reciprocidad",
    num: "03",
    titulo: "Dar y recibir en equilibrio",
    texto:
      "Tiempo Solidario es un espacio abierto donde podés ofrecer lo que sabés hacer y recibir ayuda cuando la necesitás."
  }
];

function Inicio() {
  const manejarMovimientoMouse = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <>
      <section className="tiempo-solidario">
        <div className="contenido">

          {/* HERO MODERNO */}
          <header className="hero-moderno">
            <div className="hero-pill">
              <span className="pill-dot"></span>
              Banco de tiempo colaborativo
            </div>

            <div className="hero-brand-row">
              <img
                src={logo}
                alt="Logo Tiempo Solidario"
                className="logo"
              />
            </div>

            <h1 className="hero-titulo">
              Compartí tus habilidades,{" "}
              <span className="texto-gradiente">multiplicá tu tiempo.</span>
            </h1>

            <p className="hero-subtitulo">
              Una red humana donde el valor no se mide en dinero, sino en horas
              de ayuda mutua y solidaridad real.
            </p>

            <div className="hero-stats">
              <div className="stat-chip">
                <span>⏱️</span> <strong>1h = 1h</strong> El tiempo de todos vale igual
              </div>
              <div className="stat-chip">
                <span>🤝</span> <strong>100%</strong> Intercambio solidario
              </div>
              <div className="stat-chip">
                <span>✨</span> <strong>+Habilidades</strong> Compartidas en red
              </div>
            </div>
          </header>

          {/* CARRUSEL SHOWCASE */}
          <div className="carrusel-container">
            <Carrusel />
          </div>

          {/* BENTO GRID INTERACTIVO */}
          <div className="descripcion">
            <div className="bento-grid">
              {PILARES.map((item, idx) => (
                <article
                  key={idx}
                  className="bento-card"
                  onMouseMove={manejarMovimientoMouse}
                >
                  <div className="bento-spotlight" />
                  <div className="bento-header-row">
                    <span className="bento-tag">{item.tag}</span>
                    <span className="bento-num">{item.num}</span>
                  </div>
                  <h3>{item.titulo}</h3>
                  <p>{item.texto}</p>
                </article>
              ))}
            </div>

            <div
              className="manifiesto-banner"
              onMouseMove={manejarMovimientoMouse}
            >
              <div className="bento-spotlight" />
              <span className="manifiesto-kicker">NUESTRA ESENCIA</span>
              <p className="manifiesto-texto">
                “Porque cuando compartimos tiempo,{" "}
                <span className="acento-luz">compartimos vida.</span>”
              </p>
            </div>
          </div>

          {/* VIDEO SHOWCASE */}
          <div className="video-showcase">
            <div className="video-header">
              <span className="video-badge">▶ Conocé cómo funciona</span>
            </div>
            <video
              autoPlay
              muted
              loop
              playsInline
              controls
              className="video"
              src={tiempoSolidario}
            />
          </div>

        </div>
      </section>

      <AvatarGuia pasos={PASOS_INICIO} />
    </>
  );
}

export default Inicio;