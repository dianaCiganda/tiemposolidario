import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../navbar/Navbar.css";
import logo from "../../assets/logo.png";

const Navbar = () => {
  const [menuAbierto, setMenuAbierto] = useState(false); //por defecto el menu desplegable responsive aparece cerrado
  const [cantidadNotificaciones, setCantidadNotificaciones] = useState(0);

  const toggleMenu = () => setMenuAbierto(!menuAbierto); //Si el menu esta cerrado lo abre y sino viceversa
  const cerrarMenu = () => setMenuAbierto(false);

  const cargarNotificaciones = () => {
    // Obtiene el usuario actual
    const usuario = JSON.parse(localStorage.getItem("usuarioLogueado"));
    if (!usuario) return;

    const todas =
      JSON.parse(localStorage.getItem("notificacionesUsuario")) || []; //guarda las notificaciones en la localStorage

    // Filtra SOLO las notificaciones del usuario actual
    const delUsuario = todas.filter(
      (n) => n.dni === usuario.dni && n.leida === false
    ); //guarda en una constante las notificaciones no leidas del usuario

    setCantidadNotificaciones(delUsuario.length); //va a mostrar la cantidad de notificaciones no leidas para ese usuario
  };

  useEffect(() => {
    cargarNotificaciones();

    const handler = () => cargarNotificaciones(); //funcion manejadora para cargar notificaciones cuando la ventana abre
    window.addEventListener("notificaciones-actualizadas", handler);

    return () => {
      window.removeEventListener("notificaciones-actualizadas", handler); //cuando abro las notificaciones y las leo me desaparece el contador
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
