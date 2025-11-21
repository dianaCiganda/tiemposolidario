import React, { useEffect, useState } from "react";
import "../stiles/Notificaciones.css";

const Notificaciones = () => {
  const [notificaciones, setNotificaciones] = useState([]);

  useEffect(() => {
    const usuario = JSON.parse(localStorage.getItem("usuarioLogueado"));
    if (!usuario) return;

    const todas = JSON.parse(localStorage.getItem("notificacionesUsuario")) || [];
    const delUsuario = todas.filter((n) => n.dni === usuario.dni);

    setNotificaciones(delUsuario);

    // Marcar como leídas
    const actualizadas = todas.map((n) =>
      n.dni === usuario.dni ? { ...n, leida: true } : n
    );

    localStorage.setItem("notificacionesUsuario", JSON.stringify(actualizadas));
    window.dispatchEvent(new CustomEvent("notificaciones-actualizadas"));
  }, []);

  const aprobarHoras = (idRegistro, idNotificacion) => {
    const registros = JSON.parse(localStorage.getItem("horasRegistradas")) || [];

    const nuevosRegistros = registros.map((r) =>
      r.id === idRegistro ? { ...r, estado: "aprobada" } : r
    );
    localStorage.setItem("horasRegistradas", JSON.stringify(nuevosRegistros));

    const todas = JSON.parse(localStorage.getItem("notificacionesUsuario")) || [];
    const nuevasNotif = todas.map((n) =>
      n.id === idNotificacion
        ? { ...n, aprobada: true, mensaje: "Horas aprobadas correctamente." }
        : n
    );

    localStorage.setItem("notificacionesUsuario", JSON.stringify(nuevasNotif));

    const usuario = JSON.parse(localStorage.getItem("usuarioLogueado"));
    setNotificaciones(nuevasNotif.filter((n) => n.dni === usuario.dni));

    window.dispatchEvent(new CustomEvent("horas-actualizadas"));
    window.dispatchEvent(new CustomEvent("notificaciones-actualizadas"));
  };

  const usuario = JSON.parse(localStorage.getItem("usuarioLogueado"));

  return (
    <div className="notificaciones-container">
      <div className="notificaciones-card">
        <div className="notificaciones-header">
          <span className="notificaciones-icon">🔔</span>
          <h2>Notificaciones</h2>
        </div>

        {notificaciones.length === 0 ? (
          <p className="sin-notificaciones">No tenés notificaciones.</p>
        ) : (
          <ul className="lista-notificaciones">
            {notificaciones.map((n) => (
              <li key={n.id} className="notificacion-item">
                <strong>{n.fecha}</strong>
                <p>{n.mensaje}</p>

                {/* BOTÓN SOLO PARA EL ALUMNO */}
                {!n.aprobada && usuario.dni === n.dni && (
                  <button
                    className="boton"
                    onClick={() => aprobarHoras(n.idRegistro, n.id)}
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
