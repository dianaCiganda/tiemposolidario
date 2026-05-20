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
  "http://localhost:3000/notificaciones";

const Navbar = () => {

  const [
    menuAbierto,
    setMenuAbierto,
  ] = useState(false);

  const [
    cantidadNotificaciones,
    setCantidadNotificaciones,
  ] = useState(0);

  // =========================
  // MENU
  // =========================

  const toggleMenu = () =>
    setMenuAbierto(
      !menuAbierto
    );

  const cerrarMenu = () =>
    setMenuAbierto(false);

  // =========================
  // CARGAR NOTIFICACIONES
  // =========================

  const cargarNotificaciones =
    async () => {

      try {

        const local =
          localStorage.getItem(
            "usuarioLogueado"
          );

        if (!local) {
          return;
        }

        const usuario =
          JSON.parse(local);

        if (!usuario?.id) {
          return;
        }

        const response =
          await fetch(
            `${API_URL}/usuario/${usuario.id}`
          );

        if (!response.ok) {

          throw new Error(
            "Error al cargar notificaciones"
          );
        }

        const data =
          await response.json();

        const lista =
          Array.isArray(data)
            ? data
            : [];

        // 🔥 SOLO NO LEÍDAS

        const noLeidas =
          lista.filter(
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

    // 🔥 EVENTO PERSONALIZADO

    const actualizar = () => {

      cargarNotificaciones();

    };

    window.addEventListener(
      "notificaciones-actualizadas",
      actualizar
    );

    // 🔥 ACTUALIZAR CADA 5 SEGUNDOS

    const intervalo =
      setInterval(() => {

        cargarNotificaciones();

      }, 5000);

    return () => {

      window.removeEventListener(
        "notificaciones-actualizadas",
        actualizar
      );

      clearInterval(
        intervalo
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

      <div className=
        "navbar-logo"
      >

        <Link
          to="/"
          className=
            "navbar-link"

          onClick={
            cerrarMenu
          }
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
            className=
              "navbar-link"

            onClick={
              cerrarMenu
            }
          >

            Mi Perfil

          </Link>

        </li>

        <li>

          <Link
            to="/matcheo"
            className=
              "navbar-link"

            onClick={
              cerrarMenu
            }
          >

            Matchear

          </Link>

        </li>

        <li>

          <Link
            to="/panelhoras"
            className=
              "navbar-link"

            onClick={
              cerrarMenu
            }
          >

            Panel Horas

          </Link>

        </li>

        <li>

          <Link
            to="/billetera"
            className=
              "navbar-link"

            onClick={
              cerrarMenu
            }
          >

            Billetera

          </Link>

        </li>

        <li>

          <Link
            to="/mensaje"
            className=
              "navbar-link"

            onClick={
              cerrarMenu
            }
          >

            Mensajes

          </Link>

        </li>

        {/* 🔥 NOTIFICACIONES */}

        <li className=
          "notificacion-li"
        >

          <Link
            to="/notificaciones"
            className=
              "navbar-link"

            onClick={
              cerrarMenu
            }
          >

            🔔 Notificaciones

            {cantidadNotificaciones >
              0 && (

              <span className=
                "notificacion-dot"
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
            className=
              "navbar-link"

            onClick={
              cerrarMenu
            }
          >

            Cerrar Sesión

          </Link>

        </li>

      </ul>

      {/* MENU MOBILE */}

      <div
        className=
          "menu-toggle"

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