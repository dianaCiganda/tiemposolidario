import React from "react";
import "../footer/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-contenido">
        <h3 className="footer-logo">💜 Tiempo Solidario</h3>
        <p className="footer-descripcion">
          Plataforma para compartir conocimientos y tiempo de manera solidaria.
        </p>
      </div>

      <div className="footer-enlaces">
        <a href="/">Inicio</a>
        <a href="/sobre-nosotros">Sobre nosotros</a>
        <a href="/contacto">Contacto</a>
        <a href="/preguntas-frecuentes">Preguntas frecuentes</a>
      </div>

      <div className="footer-copy">
        <p>© {new Date().getFullYear()} Tiempo Solidario — Todos los derechos reservados</p>
      </div>
    </footer>
  );
};

export default Footer;
