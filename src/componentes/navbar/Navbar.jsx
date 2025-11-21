import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../navbar/Navbar.css";
import logo from "../../assets/logo.png";
const Navbar = () => {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [cantidadNotificaciones, setCantidadNotificaciones] = useState(0);
  const toggleMenu = () => setMenuAbierto(!menuAbierto);
  const cerrarMenu = () => setMenuAbierto(false);
  // :campana: Cargar notificaciones no leídas
  const cargarNotificaciones = () => {
    const todas =
      JSON.parse(localStorage.getItem("notificacionesUsuario")) || [];
    const noLeidas = todas.filter((n) => n.leida === false);
    setCantidadNotificaciones(noLeidas.length);
  };
  useEffect(() => {
    cargarNotificaciones();
    // Cuando PanelHoras o el perfil actualicen notificaciones:
    const handler = () => cargarNotificaciones();
    window.addEventListener("notificaciones-actualizadas", handler);
    return () => {
      window.removeEventListener("notificaciones-actualizadas", handler);
    };
  }, []);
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
        {/* :campana: Notificaciones con punto rojo */}
        <li className="notificacion-li">
          <Link
            to="/notificaciones"
            className="navbar-link"
            onClick={cerrarMenu}
          >
            Notificaciones
            {cantidadNotificaciones > 0 && (
              <span className="notificacion-dot">{cantidadNotificaciones}</span>
            )}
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