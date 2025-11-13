import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../navbar/Navbar.css";
import logo from "../../assets/logo.png";

const Navbar = () => {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const toggleMenu = () => setMenuAbierto(!menuAbierto);
  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <nav className={`navbar ${menuAbierto ? "active" : ""}`}>
      <div className="navbar-logo">
        <Link to="/" className="navbar-link" onClick={cerrarMenu}>
          <img src={logo} alt="Logo" className="logo" />
        </Link>
      </div>
      <ul className={`navbar-links ${menuAbierto ? "show" : ""}`}>
        <li>
          <Link to="/miperfil" className="navbar-link" onClick={cerrarMenu}>
            Mi Perfil
          </Link>
        </li>
        <li>
          <Link to="/matcheo" className="navbar-link" onClick={cerrarMenu}>
            Matchear
          </Link>
        </li>
        <li>
          <Link to="/panelhoras" className="navbar-link" onClick={cerrarMenu}>
            Panel Horas
          </Link>
        </li>
        <li>
          <Link to="/billetera" className="navbar-link" onClick={cerrarMenu}>
            Billetera
          </Link>
        </li>
        <li>
          <Link to="/mensaje" className="navbar-link" onClick={cerrarMenu}>
            Mensajes
          </Link>
        </li>
        <li>
          <Link to="/notificaciones" className="navbar-link" onClick={cerrarMenu}>
            Notificaciones
          </Link>
        </li>
        <li>
          <Link to="/" className="navbar-link" onClick={cerrarMenu}>
            Cerrar Sesión
          </Link>
        </li>
      </ul>
      <div className="menu-toggle" onClick={toggleMenu}>
        <div className={`bar ${menuAbierto ? "open" : ""}`}></div>
        <div className={`bar ${menuAbierto ? "open" : ""}`}></div>
        <div className={`bar ${menuAbierto ? "open" : ""}`}></div>
      </div>
    </nav>
  );
};

export default Navbar;
