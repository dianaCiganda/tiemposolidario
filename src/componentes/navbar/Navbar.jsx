import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../navbar/Navbar.css";
import logo from "../../assets/logo.png";

const API_URL =
  "http://localhost:3000/notificaciones";

const Navbar = () => {

  const [menuAbierto, setMenuAbierto] =
    useState(false);

  const [
    cantidadNotificaciones,
    setCantidadNotificaciones,
  ] = useState(0);

  // =========================
  // MENU
  // =========================

  const toggleMenu = () =>
    setMenuAbierto(!menuAbierto);

  const cerrarMenu = () =>
    setMenuAbierto(false);

  // =========================
  // CARGAR NOTIFICACIONES
  // =========================

  const cargarNotificaciones =
    async () => {

      try {

        const usuario = JSON.parse(
          localStorage.getItem(
            "usuarioLogueado"
          )
        );

        if (!usuario?.id) return;

        const response =
          await fetch(
            `${API_URL}/usuario/${usuario.id}`
          );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            "Error al cargar notificaciones"
          );
        }

        // 🔥 SOLO NO LEÍDAS
        const noLeidas =
          data.filter(
            (n) => !n.leida
          );

        setCantidadNotificaciones(
          noLeidas.length
        );

      } catch (error) {

        console.error(
          "Error notificaciones:",
          error
        );
      }
    };

  // =========================
  // EFFECT
  // =========================

  useEffect(() => {

    cargarNotificaciones();

    // 🔥 ACTUALIZAR EN TIEMPO REAL
    const actualizar = () => {
      cargarNotificaciones();
    };

    window.addEventListener(
      "notificaciones-actualizadas",
      actualizar
    );

    return () => {

      window.removeEventListener(
        "notificaciones-actualizadas",
        actualizar
      );
    };

  }, []);

  // =========================
  // RENDER
  // =========================

  return (

    <nav
      className={`navbar ${
        menuAbierto
          ? "active"
          : ""
      }`}
    >

      {/* LOGO */}
      <div className="navbar-logo">

        <Link
          to="/"
          className="navbar-link"
          onClick={cerrarMenu}
        >

          <img
            src={logo}
            alt="Logo"
            className="logo"
          />

        </Link>

      </div>

      {/* LINKS */}
      <ul
        className={`navbar-links ${
          menuAbierto
            ? "show"
            : ""
        }`}
      >

        <li>

          <Link
            to="/miperfil"
            className="navbar-link"
            onClick={cerrarMenu}
          >
            Mi Perfil
          </Link>

        </li>

        <li>

          <Link
            to="/matcheo"
            className="navbar-link"
            onClick={cerrarMenu}
          >
            Matchear
          </Link>

        </li>

        <li>

          <Link
            to="/panelhoras"
            className="navbar-link"
            onClick={cerrarMenu}
          >
            Panel Horas
          </Link>

        </li>

        <li>

          <Link
            to="/billetera"
            className="navbar-link"
            onClick={cerrarMenu}
          >
            Billetera
          </Link>

        </li>

        <li>

          <Link
            to="/mensaje"
            className="navbar-link"
            onClick={cerrarMenu}
          >
            Mensajes
          </Link>

        </li>

        {/* 🔥 NOTIFICACIONES */}
        <li className="notificacion-li">

          <Link
            to="/notificaciones"
            className="navbar-link"
            onClick={cerrarMenu}
          >

            🔔 Notificaciones

            {cantidadNotificaciones >
              0 && (

              <span className="notificacion-dot">

                {
                  cantidadNotificaciones
                }

              </span>

            )}

          </Link>

        </li>

        <li>

          <Link
            to="/"
            className="navbar-link"
            onClick={cerrarMenu}
          >
            Cerrar Sesión
          </Link>

        </li>

      </ul>

      {/* MENU MOBILE */}
      <div
        className="menu-toggle"
        onClick={toggleMenu}
      >

        <div
          className={`bar ${
            menuAbierto
              ? "open"
              : ""
          }`}
        ></div>

        <div
          className={`bar ${
            menuAbierto
              ? "open"
              : ""
          }`}
        ></div>

        <div
          className={`bar ${
            menuAbierto
              ? "open"
              : ""
          }`}
        ></div>

      </div>

    </nav>
  );
};

export default Navbar;