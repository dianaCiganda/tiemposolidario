import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../navbar/Navbar.css";
import logo from "../../assets/logo.png";

const API_NOTIFICACIONES = `${import.meta.env.VITE_API_URL}/notificaciones`;
const API_MENSAJES = `${import.meta.env.VITE_API_URL}/mensajes`;

const Navbar = () => {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [cantidadNotificaciones, setCantidadNotificaciones] = useState(0);
  const [cantidadMensajes, setCantidadMensajes] = useState(0);

  const toggleMenu = () => setMenuAbierto(!menuAbierto);
  const cerrarMenu = () => setMenuAbierto(false);

  const cargarContadores = async () => {
    try {
      const local = localStorage.getItem("usuarioLogueado");
      const token = localStorage.getItem("token");

      if (!local || !token) return;

      const usuario = JSON.parse(local);
      if (!usuario?.id) return;

      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      const [resNotif, resMensajes] = await Promise.all([
        fetch(`${API_NOTIFICACIONES}/usuario/${usuario.id}`, { headers }),
        fetch(`${API_MENSAJES}/${usuario.id}`, { headers }),
      ]);

      if (resNotif.ok) {
        const dataNotif = await resNotif.json();
        const listaNotif = Array.isArray(dataNotif) ? dataNotif : [];
        const noLeidas = listaNotif.filter((n) => !n.leida && !n.aprobada);
        setCantidadNotificaciones(noLeidas.length);
      }

      if (resMensajes.ok) {
        const dataMensajes = await resMensajes.json();
        const listaMensajes = Array.isArray(dataMensajes) ? dataMensajes : [];

        // Solo contamos los mensajes recibidos por el usuario actual que no estén leídos
        const mensajesNoLeidos = listaMensajes.filter(
          (m) => m.receptor?.id === usuario.id && !m.leido
        );
        setCantidadMensajes(mensajesNoLeidos.length);
      }
    } catch (error) {
      console.error("Error cargando notificaciones:", error);
    }
  };

  const abrirMensajes = async () => {
    cerrarMenu();
    setCantidadMensajes(0);

    try {
      const local = localStorage.getItem("usuarioLogueado");
      const token = localStorage.getItem("token");
      if (!local || !token) return;

      const usuario = JSON.parse(local);
      if (!usuario?.id) return;

      await fetch(`${API_MENSAJES}/leer/${usuario.id}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
    } catch (error) {
      console.error("Error al marcar mensajes como leídos:", error);
    }
  };

  useEffect(() => {
    cargarContadores();

    const actualizar = () => {
      cargarContadores();
    };

    window.addEventListener("notificaciones-actualizadas", actualizar);
    window.addEventListener("horas-actualizadas", actualizar);
    window.addEventListener("mensajes-actualizados", actualizar);

    const intervalo = setInterval(() => {
      cargarContadores();
    }, 5000);

    return () => {
      window.removeEventListener("notificaciones-actualizadas", actualizar);
      window.removeEventListener("horas-actualizadas", actualizar);
      window.removeEventListener("mensajes-actualizados", actualizar);
      clearInterval(intervalo);
    };
  }, []);

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuarioLogueado");
    cerrarMenu();
  };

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

        <li className="notificacion-li">
          <Link to="/mensaje" className="navbar-link" onClick={abrirMensajes}>
            Mensajes
            {cantidadMensajes > 0 && (
              <span className="notificacion-dot">{cantidadMensajes}</span>
            )}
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
              <span className="notificacion-dot">
                {cantidadNotificaciones}
              </span>
            )}
          </Link>
        </li>

        <li>
          <Link to="/" className="navbar-link" onClick={cerrarSesion}>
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