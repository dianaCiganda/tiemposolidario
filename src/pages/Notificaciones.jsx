import React, { useEffect, useState } from "react";
import "../stiles/Notificaciones.css";
import Swal from "sweetalert2";

const API_URL = `${import.meta.env.VITE_API_URL}/notificaciones`;
const VALORACIONES_URL = `${import.meta.env.VITE_API_URL}/valoraciones`;

const Notificaciones = () => {
  const [notificaciones, setNotificaciones] = useState([]);
  const [cantidadNoLeidas, setCantidadNoLeidas] = useState(0);

  const token = localStorage.getItem("token");

  const authHeaders = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  // =========================
  // ESTRELLAS UI
  // =========================
  const renderEstrellas = (puntos = 0) => {
    const estrellas = [];

    for (let i = 1; i <= 5; i++) {
      estrellas.push(
        <span key={i} style={{ color: i <= puntos ? "#f5c518" : "#ccc" }}>
          ★
        </span>
      );
    }

    return estrellas;
  };

  // =========================
  // VALORAR USUARIO
  // =========================
  const valorarUsuario = async (usuarioValoradoId) => {
    const { value: rating } = await Swal.fire({
      title: "Valorar usuario",
      text: "Selecciona una puntuación",
      input: "range",
      inputAttributes: {
        min: 1,
        max: 5,
        step: 1,
      },
      inputValue: 3,
      showCancelButton: true,
    });

    if (!rating) return;

    try {
      const res = await fetch(VALORACIONES_URL, {
        method: "POST",
        headers: authHeaders,
        body: JSON.stringify({
          usuarioValoradoId,   // ✅ FIX IMPORTANTE
          puntuacion: Number(rating),
        }),
      });

      if (!res.ok) throw new Error("Error al valorar");

      Swal.fire({
        icon: "success",
        title: "Usuario valorado",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo guardar la valoración",
      });
    }
  };

  // =========================
  // APROBAR HORAS
  // =========================
  const aprobarHoras = async (notificacion) => {
    try {
      const response = await fetch(
        `${API_URL}/aprobar/${notificacion.id}`,
        {
          method: "PUT",
          headers: authHeaders,
        }
      );

      if (!response.ok) throw new Error("Error al aprobar");

      await response.json();

      const nuevas = notificaciones.map((n) =>
        n.id === notificacion.id
          ? { ...n, aprobada: true, leida: true }
          : n
      );

      setNotificaciones(nuevas);

      setCantidadNoLeidas(
        nuevas.filter((n) => !n.leida && !n.aprobada).length
      );

      window.dispatchEvent(new Event("notificaciones-actualizadas"));

      Swal.fire({
        icon: "success",
        title: "Horas aprobadas",
        timer: 1200,
        showConfirmButton: false,
      });

      // 👇 PREGUNTA DE VALORACIÓN
      const confirmar = await Swal.fire({
        title: "¿Deseas valorar a este usuario?",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Sí, valorar",
        cancelButtonText: "Ahora no",
      });

      if (confirmar.isConfirmed) {
        valorarUsuario(notificacion.emisor?.id); // ✅ FIX seguro
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudieron aprobar las horas",
      });
    }
  };

  // =========================
  // CARGAR NOTIFICACIONES
  // =========================
  const cargarNotificaciones = async () => {
    try {
      const local = localStorage.getItem("usuarioLogueado");
      if (!local) return;

      const usuario = JSON.parse(local);
      if (!usuario?.id) return;

      const response = await fetch(
        `${API_URL}/usuario/${usuario.id}`,
        { headers: authHeaders }
      );

      if (!response.ok) throw new Error("Error al cargar");

      const data = await response.json();

      const lista = Array.isArray(data) ? data : [];

      setNotificaciones(lista);

      setCantidadNoLeidas(lista.filter((n) => !n.leida).length);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message,
      });
    }
  };

  useEffect(() => {
    cargarNotificaciones();

    const actualizar = () => cargarNotificaciones();

    window.addEventListener("horas-actualizadas", actualizar);
    window.addEventListener("notificaciones-actualizadas", actualizar);

    const interval = setInterval(cargarNotificaciones, 4000);

    return () => {
      window.removeEventListener("horas-actualizadas", actualizar);
      window.removeEventListener("notificaciones-actualizadas", actualizar);
      clearInterval(interval);
    };
  }, []);

  // =========================
  // RENDER
  // =========================
  return (
    <div className="notificaciones-container">
      <div className="notificaciones-card">

        <div className="notificaciones-header">
          <div className="header-flex">
            <h2>🔔 Notificaciones</h2>
            <div className="contador-notificaciones">
              {cantidadNoLeidas}
            </div>
          </div>
        </div>

        {notificaciones.length === 0 ? (
          <p>📭 No hay notificaciones</p>
        ) : (
          <>
            {notificaciones.map((n) => (
              <div key={n.id} className="notificacion-item">

                <p>
                  <strong>👤 {n.emisor?.nombre || "Usuario"}</strong>
                </p>

                {/* ⭐ ESTRELLAS DEL USUARIO */}
                <div>
                  {renderEstrellas(n.emisor?.promedio || 0)}
                </div>

                <p>🕒 {n.mensaje}</p>

                {n.aprobada ? (
                  <span className="aprobada">✅ Horas aprobadas</span>
                ) : (
                  <button className="boton" onClick={() => aprobarHoras(n)}>
                    ✔️ Aprobar horas
                  </button>
                )}
              </div>
            ))}

            <p className="notificaciones-final">
              📌 Total de notificaciones: {notificaciones.length}
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default Notificaciones;