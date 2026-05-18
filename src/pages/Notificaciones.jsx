import React, { useEffect, useState } from "react";
import "../stiles/Notificaciones.css";

const API_URL =
  "http://localhost:3000/notificaciones";

const Notificaciones = () => {

  const [notificaciones, setNotificaciones] =
    useState([]);

  const [cantidadNoLeidas, setCantidadNoLeidas] =
    useState(0);

  const usuario = JSON.parse(
    localStorage.getItem(
      "usuarioLogueado"
    )
  );

  // =========================
  // CARGAR NOTIFICACIONES
  // =========================

  useEffect(() => {

    if (!usuario?.id) return;

    const cargarNotificaciones =
      async () => {

        try {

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

          setNotificaciones(data);

          // 🔥 contador
          const noLeidas =
            data.filter(
              (n) => !n.leida
            ).length;

          setCantidadNoLeidas(noLeidas);

          localStorage.setItem(
            "notificacionesNoLeidas",
            noLeidas
          );

          window.dispatchEvent(
            new Event("notificaciones-actualizadas")
          );

          // 🔥 marcar como leídas
          await fetch(
            `${API_URL}/leidas/${usuario.id}`,
            {
              method: "PUT",
            }
          );

        } catch (error) {

          console.error(error);
        }
      };

    cargarNotificaciones();

  }, [usuario?.id]);

  // =========================
  // APROBAR HORAS
  // =========================

  const aprobarHoras = async (
    idRegistro,
    idNotificacion
  ) => {

    try {

      // 🔥 aprobar en backend
      await fetch(
        `${API_URL}/aprobar/${idNotificacion}`,
        {
          method: "PUT",
        }
      );

      // 🔥 actualizar local
      const nuevas =
        notificaciones.map((n) =>

          n.id === idNotificacion
            ? {
              ...n,
              aprobada: true,
              mensaje:
                "Horas aprobadas correctamente.",
            }
            : n
        );

      setNotificaciones(nuevas);

      // 🔥 avisar componentes
      window.dispatchEvent(
        new CustomEvent(
          "horas-actualizadas"
        )
      );

    } catch (error) {

      console.error(error);
    }
  };

  // =========================
  // RENDER
  // =========================

  return (

    <div className="notificaciones-container">

      <div className="notificaciones-card">

        <div className="notificaciones-header">

          <div className="header-flex">

            <span className="notificaciones-icon">
              🔔
            </span>

            <h2>
              Notificaciones
            </h2>

          </div>

          {/* 🔥 CONTADOR */}
          {cantidadNoLeidas > 0 && (

            <div className="contador-notificaciones">

              {cantidadNoLeidas}

            </div>

          )}

        </div>

        {notificaciones.length === 0 ? (

          <p className="sin-notificaciones">
            No tenés notificaciones.
          </p>

        ) : (

          <ul className="lista-notificaciones">

            {notificaciones.map((n) => (

              <li
                key={n.id}
                className={`notificacion-item ${!n.leida
                  ? "no-leida"
                  : ""
                  }`}
              >

                <strong>
                  {n.fecha}
                </strong>

                {/* 🔥 QUIÉN REGISTRÓ */}
                <p>

                  {/* 🔥 QUIÉN REGISTRÓ */}
                  <p>

                    <strong>
                      {n.emisor?.nombre}{" "}
                      {n.emisor?.apellido}
                    </strong>{" "}
                    te registró horas.

                  </p>

                </p>

                {n.mensaje.includes("aprobó") ? (

                  <p>
                    ✅ <strong>
                      {n.emisor?.nombre}{" "}
                      {n.emisor?.apellido}
                    </strong>{" "}
                    aprobó tus horas.
                  </p>

                ) : (

                  <p>
                    ⏳ <strong>
                      {n.emisor?.nombre}{" "}
                      {n.emisor?.apellido}
                    </strong>{" "}
                    te registró horas.
                  </p>

                )}
                {!n.aprobada && (

                  <button
                    className="boton"
                    onClick={() =>
                      aprobarHoras(
                        n.idRegistro,
                        n.id
                      )
                    }
                  >
                    ✔️ Aprobar horas
                  </button>

                )}

              </li>
            ))}

          </ul>
        )}

      </div>

    </div>
  );
};

export default Notificaciones;