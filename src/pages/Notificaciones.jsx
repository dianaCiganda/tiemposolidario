import React, { useEffect, useState } from "react";
import "../stiles/Notificaciones.css";

const Notificaciones = () => { //un estado para notificaciones en principio vacio(array)
  const [notificaciones, setNotificaciones] = useState([]);

  useEffect(() => { //guarda el usuario en el localSt
    const usuario = JSON.parse(localStorage.getItem("usuarioLogueado"));
    if (!usuario) return;// si no hay usuario sale

    const todas = JSON.parse(localStorage.getItem("notificacionesUsuario")) || []; //guarda todas las notifiacciones
    const delUsuario = todas.filter((n) => n.dni === usuario.dni);//guarda las notificaciones del usuario actaul por dni

    setNotificaciones(delUsuario); //actualiza el estado de notificaciones

    // Marca como leídas
    const actualizadas = todas.map((n) =>
      n.dni === usuario.dni ? { ...n, leida: true } : n
    );

    localStorage.setItem("notificacionesUsuario", JSON.stringify(actualizadas));
    window.dispatchEvent(new CustomEvent("notificaciones-actualizadas"));
  }, []);

  const aprobarHoras = (idRegistro, idNotificacion) => { //funcion que permite aprobar horas
    const registros = JSON.parse(localStorage.getItem("horasRegistradas")) || [];//gurda las horas registradas

    const nuevosRegistros = registros.map((r) => //se fija si hay nuevos registros para guardar
      r.id === idRegistro ? { ...r, estado: "aprobada" } : r
    );
    localStorage.setItem("horasRegistradas", JSON.stringify(nuevosRegistros));

    const todas = JSON.parse(localStorage.getItem("notificacionesUsuario")) || [];
    const nuevasNotif = todas.map((n) =>
      n.id === idNotificacion
        ? { ...n, aprobada: true, mensaje: "Horas aprobadas correctamente." } //si el usuario aprueba las horas lanza un mensaje de aprobacion
        : n
    );

    localStorage.setItem("notificacionesUsuario", JSON.stringify(nuevasNotif));//guarda en el Local las nuevas notificaciones
    //si el usuario esta logeado filtra por dni, las notificaciones y las actualiza
    const usuario = JSON.parse(localStorage.getItem("usuarioLogueado"));
    setNotificaciones(nuevasNotif.filter((n) => n.dni === usuario.dni));

    window.dispatchEvent(new CustomEvent("horas-actualizadas")); //sirve para disparar un evento personalizado en la ventana del navegador, avisa que algo cambio. Se actualizaron horas o notificaciones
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
