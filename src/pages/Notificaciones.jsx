import React, {
  useEffect,
  useState,
} from "react";

import "../stiles/Notificaciones.css";

import Swal from "sweetalert2";

const API_URL =
  "http://localhost:3000/notificaciones";

const Notificaciones = () => {

  const [
    notificaciones,
    setNotificaciones,
  ] = useState([]);

  const [
    cantidadNoLeidas,
    setCantidadNoLeidas,
  ] = useState(0);

  // =========================
  // CARGAR NOTIFICACIONES
  // =========================

  const cargarNotificaciones =
    async () => {

    try {

      // =========================
      // LEER USUARIO
      // =========================

      const local =
        localStorage.getItem(
          "usuarioLogueado"
        );

      if (!local) {

        console.log(
          "NO EXISTE USUARIO"
        );

        return;
      }

      const usuario =
        JSON.parse(local);

      console.log(
        "USUARIO:",
        usuario
      );

      if (!usuario?.id) {
        return;
      }

      // =========================
      // FETCH
      // =========================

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

      console.log(
        "NOTIFICACIONES:",
        data
      );

      const lista =
        Array.isArray(data)
          ? data
          : [];

      setNotificaciones(
        lista
      );

      const noLeidas =
        lista.filter(
          (n) => !n.leida
        ).length;

      setCantidadNoLeidas(
        noLeidas
      );

    } catch (error) {

      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Error",
        text:
          "No se pudieron cargar notificaciones",
      });
    }
  };

  // =========================
  // USE EFFECT
  // =========================

  useEffect(() => {

    const timeout =
      setTimeout(() => {

        cargarNotificaciones();

      }, 1000);

    return () =>
      clearTimeout(timeout);

  }, []);

  // =========================
  // APROBAR HORAS
  // =========================

  const aprobarHoras =
    async (notificacion) => {

    try {

      const response =
        await fetch(
          `${API_URL}/aprobar/${notificacion.id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type":
                "application/json",
            },
          }
        );

      if (!response.ok) {

        throw new Error(
          "Error al aprobar"
        );
      }

      await response.json();

      Swal.fire({
        icon: "success",
        title:
          "Horas aprobadas",
        timer: 1500,
        showConfirmButton:
          false,
      });

      // =========================
      // ACTUALIZAR
      // =========================

      setNotificaciones(
        (prev) =>
          prev.map((n) =>
            n.id ===
            notificacion.id
              ? {
                  ...n,
                  aprobada: true,
                  leida: true,
                }
              : n
          )
      );

      setCantidadNoLeidas(
        (prev) =>
          prev > 0
            ? prev - 1
            : 0
      );

    } catch (error) {

      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Error",
        text:
          "No se pudieron aprobar las horas",
      });
    }
  };

  // =========================
  // RENDER
  // =========================

  return (

    <div className=
      "notificaciones-container"
    >

      <div className=
        "notificaciones-card"
      >

        {/* HEADER */}

        <div className=
          "notificaciones-header"
        >

          <div className=
            "header-flex"
          >

            <h2>
              Notificaciones
            </h2>

            <div className=
              "contador-notificaciones"
            >

              {
                cantidadNoLeidas
              }

            </div>

          </div>

        </div>

        {/* SIN NOTIFICACIONES */}

        {notificaciones.length === 0 ? (

          <p>
            No hay notificaciones
          </p>

        ) : (

          <>
            {notificaciones.map(
              (
                notificacion
              ) => (

                <div
                  key={
                    notificacion.id
                  }

                  className={`notificacion-item ${
                    notificacion.leida
                      ? ""
                      : "no-leida"
                  }`}
                >

                  <p>

                    <strong>

                      {
                        notificacion
                          .emisor
                          ?.nombre ||
                        "Usuario"
                      }

                    </strong>

                  </p>

                  <p>

                    {
                      notificacion.mensaje
                    }

                  </p>

                  {notificacion.aprobada ? (

                    <span className=
                      "aprobada"
                    >

                      ✅ Horas aprobadas

                    </span>

                  ) : (

                    <button
                      className=
                        "boton"

                      onClick={() =>
                        aprobarHoras(
                          notificacion
                        )
                      }
                    >

                      Aprobar horas

                    </button>

                  )}

                </div>
              )
            )}

            <p className=
              "notificaciones-final"
            >

              Total de notificaciones:
              {" "}
              {
                notificaciones.length
              }

            </p>
          </>
        )}

      </div>

    </div>
  );
};

export default Notificaciones;