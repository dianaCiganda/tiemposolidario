import React, {
  useState,
  useEffect,
} from "react";

import {
  Link,
} from "react-router-dom";

import "../navbar/Navbar.css";

import logo from "../../assets/logo.png";

const API_URL =
  `${import.meta.env.VITE_API_URL}/notificaciones`;

const Navbar = () => {

  const [
    menuAbierto,
    setMenuAbierto,
  ] = useState(false);

  const [
    cantidadNotificaciones,
    setCantidadNotificaciones,
  ] = useState(0);

  const toggleMenu = () =>
    setMenuAbierto(
      !menuAbierto
    );

  const cerrarMenu = () =>
    setMenuAbierto(false);

  const cargarNotificaciones =
    async () => {

      try {

        const local =
          localStorage.getItem(
            "usuarioLogueado"
          );

        const token =
          localStorage.getItem(
            "token"
          );

        if (!local || !token) {
          return;
        }

        const usuario =
          JSON.parse(local);

        if (!usuario?.id) {
          return;
        }

        const response =
          await fetch(
            `${API_URL}/usuario/${usuario.id}`,
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
                "Content-Type":
                  "application/json",
              },
            }
          );

        if (!response.ok) {

          console.error(
            "Error:",
            response.status
          );

          return;
        }

        const data =
          await response.json();

        const lista =
          Array.isArray(data)
            ? data
            : [];

        const noLeidas =
          lista.filter(
            (n) =>
              !n.leida &&
              !n.aprobada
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

  useEffect(() => {

    cargarNotificaciones();

    const actualizar =
      () => {

        cargarNotificaciones();

      };

    window.addEventListener(
      "notificaciones-actualizadas",
      actualizar
    );

    window.addEventListener(
      "horas-actualizadas",
      actualizar
    );

    const intervalo =
      setInterval(() => {

        cargarNotificaciones();

      }, 5000);

    return () => {

      window.removeEventListener(
        "notificaciones-actualizadas",
        actualizar
      );

      window.removeEventListener(
        "horas-actualizadas",
        actualizar
      );

      clearInterval(
        intervalo
      );
    };

  }, []);

  const cerrarSesion =
    () => {

      localStorage.removeItem(
        "token"
      );

      localStorage.removeItem(
        "usuarioLogueado"
      );

      cerrarMenu();
    };

  return (

    <nav
      className={`navbar ${
        menuAbierto
          ? "active"
          : ""
      }`}
    >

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

        <li className="notificacion-li">

          <Link
            to="/notificaciones"
            className="navbar-link"
            onClick={cerrarMenu}
          >

            Notificaciones

            {cantidadNotificaciones >
              0 && (

              <span
                className="notificacion-dot"
              >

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
            onClick={
              cerrarSesion
            }
          >

            Cerrar Sesión

          </Link>

        </li>

      </ul>

      <div
        className="menu-toggle"
        onClick={
          toggleMenu
        }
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