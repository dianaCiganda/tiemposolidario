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

  const token =
    localStorage.getItem(
      "token"
    );

  const authHeaders = {
    Authorization:
      `Bearer ${token}`,
    "Content-Type":
      "application/json",
  };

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
              headers:
                authHeaders,
            }
          );

        if (!response.ok) {

          throw new Error(
            "Error al aprobar"
          );
        }

        await response.json();

        const nuevasNotificaciones =
          notificaciones.map(
            (n) =>
              n.id ===
              notificacion.id
                ? {
                    ...n,
                    aprobada: true,
                    leida: true,
                  }
                : n
          );

        setNotificaciones(
          nuevasNotificaciones
        );

        const cantidad =
          nuevasNotificaciones.filter(
            (n) =>
              !n.leida &&
              !n.aprobada
          ).length;

        setCantidadNoLeidas(
          cantidad
        );

        window.dispatchEvent(
          new Event(
            "notificaciones-actualizadas"
          )
        );

        Swal.fire({
          icon: "success",
          title:
            "Horas aprobadas",
          timer: 1500,
          showConfirmButton:
            false,
        });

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
            `${API_URL}/usuario/${usuario.id}`,
            {
              headers:
                authHeaders,
            }
          );

        if (!response.ok) {

          if (
            response.status === 401
          ) {

            throw new Error(
              "Sesión vencida"
            );
          }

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
            error.message ||
            "No se pudieron cargar notificaciones",
        });
      }
    };

  // =========================
  // USE EFFECT
  // =========================

  useEffect(() => {

    cargarNotificaciones();

    const actualizar =
      () => {
        cargarNotificaciones();
      };

    window.addEventListener(
      "horas-actualizadas",
      actualizar
    );

    window.addEventListener(
      "notificaciones-actualizadas",
      actualizar
    );

    const interval =
      setInterval(() => {
        cargarNotificaciones();
      }, 4000);

    return () => {

      window.removeEventListener(
        "horas-actualizadas",
        actualizar
      );

      window.removeEventListener(
        "notificaciones-actualizadas",
        actualizar
      );

      clearInterval(
        interval
      );
    };

  }, []);

  // =========================
  // RENDER
  // =========================

  return (

    <div
      className=
        "notificaciones-container"
    >

      <div
        className=
          "notificaciones-card"
      >

        <div
          className=
            "notificaciones-header"
        >

          <div
            className=
              "header-flex"
          >

            <h2>
              🔔 Notificaciones
            </h2>

            <div
              className=
                "contador-notificaciones"
            >

              {
                cantidadNoLeidas
              }

            </div>

          </div>

        </div>

        {notificaciones.length === 0 ? (

          <p>
            📭 No hay notificaciones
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

                      👤 {
                        notificacion
                          .emisor
                          ?.nombre ||
                        "Usuario"
                      }

                    </strong>

                  </p>

                  <p>

                    🕒 {
                      notificacion.mensaje
                    }

                  </p>

                  {notificacion.aprobada ? (

                    <span
                      className=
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

                      ✔️ Aprobar horas

                    </button>

                  )}

                </div>
              )
            )}

            <p
              className=
                "notificaciones-final"
            >

              📌 Total de notificaciones:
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