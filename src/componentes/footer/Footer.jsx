import React from "react";
import { Link } from "react-router-dom";
import "../footer/Footer.css";

const Footer = () => {//este componente se repite en todas las paginas
  return (
    <footer className="footer">

      <div className="footer-enlaces">
        <Link to="/">Inicio</Link>
        <Link to="/sobre-nosotros">Sobre nosotros</Link>
        <Link to="/contacto">Contacto</Link>
        <Link to="/preguntas-frecuentes">Preguntas frecuentes</Link>
      </div>

      <div className="footer-copy">
        <p>© {new Date().getFullYear()} Tiempo Solidario — Todos los derechos reservados</p>
      </div>
    </footer>
  );
};

export default Footer;