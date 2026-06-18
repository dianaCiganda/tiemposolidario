import React, { useEffect, useState } from "react";
import "../stiles/Notificaciones.css";
import Swal from "sweetalert2";

const API_URL = `${import.meta.env.VITE_API_URL}/notificaciones`;
const VALORACIONES_URL = `${import.meta.env.VITE_API_URL}/valoraciones`;

const Notificaciones = () => {
  const [notificaciones, setNotificaciones] = useState([]);
  const [cantidadNoLeidas, setCantidadNoLeidas] = useState(0);
  const [usuariosValorados, setUsuariosValorados] = useState(new Set());

  const token = localStorage.getItem("token");

  const authHeaders = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  // =========================
  // VERIFICAR SI YA VALORÓ AL USUARIO
  // =========================
  const verificarSiYaValoro = async (usuarioValoradoId) => {
    try {
      const usuarioLogueado = JSON.parse(localStorage.getItem("usuarioLogueado"));
      if (!usuarioLogueado?.id) return false;

      const res = await fetch(
        `${VALORACIONES_URL}/verificar/${usuarioLogueado.id}/${usuarioValoradoId}`,
        { headers: authHeaders }
      );

      if (!res.ok) {
        // Si el endpoint no existe, asumimos que no ha valorado
        return false;
      }

      const data = await res.json();
      return data?.yaValoro || false;
    } catch (error) {
      console.error("Error verificando valoración:", error);
      return false;
    }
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
  // VALORAR USUARIO (ACTUALIZADO)
  // =========================
  const valorarUsuario = async (usuarioValoradoId, nombreUsuario = "usuario") => {
    // Verificar si ya ha valorado antes de mostrar el diálogo
    const yaValoro = await verificarSiYaValoro(usuarioValoradoId);
    
    if (yaValoro) {
      // Mostrar mensaje de que ya fue valorado
      Swal.fire({
        icon: "info",
        title: "Ya has valorado a este usuario",
        text: `Ya has valorado a ${nombreUsuario} anteriormente. Solo puedes valorar a cada usuario una vez.`,
        confirmButtonColor: "#3085d6",
        confirmButtonText: "Entendido",
      });
      return;
    }

    // Si no ha valorado, mostrar el diálogo para valorar
    const { value: rating, isConfirmed } = await Swal.fire({
      title: `Valorar a ${nombreUsuario}`,
      text: "Selecciona una puntuación del 1 al 5",
      input: "range",
      inputAttributes: {
        min: 1,
        max: 5,
        step: 1,
      },
      inputValue: 3,
      showCancelButton: true,
      confirmButtonText: "Enviar valoración",
      cancelButtonText: "Cancelar",
    });

    if (!isConfirmed || !rating) return;

    try {
      const res = await fetch(VALORACIONES_URL, {
        method: "POST",
        headers: authHeaders,
        body: JSON.stringify({
          usuarioValoradoId,
          puntuacion: Number(rating),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        // Verificar si el error es porque ya valoró
        if (res.status === 400 && data?.message?.includes("ya valoró")) {
          Swal.fire({
            icon: "info",
            title: "Ya has valorado a este usuario",
            text: `Ya has valorado a ${nombreUsuario} anteriormente. Solo puedes valorar a cada usuario una vez.`,
            confirmButtonColor: "#3085d6",
            confirmButtonText: "Entendido",
          });
          return;
        }
        throw new Error("Error al valorar");
      }

      // Agregar usuario a la lista de valorados
      setUsuariosValorados(prev => new Set([...prev, usuarioValoradoId]));

      Swal.fire({
        icon: "success",
        title: "✅ Usuario valorado",
        text: `Has valorado a ${nombreUsuario} con ${rating} estrellas`,
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("Error al valorar:", error);
      
      // Verificar si el error es porque ya valoró (por si el backend no lo manejó bien)
      if (error.message?.includes("ya valoró") || error.message?.includes("duplicate")) {
        Swal.fire({
          icon: "info",
          title: "Ya has valorado a este usuario",
          text: `Ya has valorado a ${nombreUsuario} anteriormente.`,
          confirmButtonColor: "#3085d6",
          confirmButtonText: "Entendido",
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "No se pudo guardar la valoración. Por favor, intenta nuevamente.",
        });
      }
    }
  };

  // =========================
  // APROBAR HORAS (ACTUALIZADO)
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
        title: "✅ Horas aprobadas",
        timer: 1500,
        showConfirmButton: false,
      });

      // Verificar si ya valoró al emisor
      const emisorId = notificacion.emisor?.id;
      const emisorNombre = notificacion.emisor?.nombre || "usuario";
      
      if (emisorId) {
        const yaValoro = await verificarSiYaValoro(emisorId);
        
        if (!yaValoro) {
          // Preguntar si quiere valorar al usuario
          const confirmar = await Swal.fire({
            title: `¿Deseas valorar a ${emisorNombre}?`,
            text: "Tu valoración ayudará a la comunidad",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Sí, valorar",
            cancelButtonText: "Ahora no",
          });

          if (confirmar.isConfirmed) {
            await valorarUsuario(emisorId, emisorNombre);
          }
        } else {
          // Mostrar mensaje informativo
          Swal.fire({
            icon: "info",
            title: "Usuario ya valorado",
            text: `Ya has valorado a ${emisorNombre} anteriormente.`,
            timer: 2000,
            showConfirmButton: false,
          });
        }
      }
    } catch (error) {
      console.error("Error aprobando horas:", error);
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
      console.error("Error cargando notificaciones:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message,
      });
    }
  };

  // =========================
  // CARGAR USUARIOS VALORADOS
  // =========================
  const cargarUsuariosValorados = async () => {
    try {
      const usuarioLogueado = JSON.parse(localStorage.getItem("usuarioLogueado"));
      if (!usuarioLogueado?.id) return;

      const res = await fetch(
        `${VALORACIONES_URL}/usuario/${usuarioLogueado.id}/valorados`,
        { headers: authHeaders }
      );

      if (!res.ok) return;

      const data = await res.json();
      const ids = data.map(item => item.usuario_valorado_id);
      setUsuariosValorados(new Set(ids));
    } catch (error) {
      console.error("Error cargando usuarios valorados:", error);
    }
  };

  useEffect(() => {
    cargarNotificaciones();
    cargarUsuariosValorados();

    const actualizar = () => {
      cargarNotificaciones();
      cargarUsuariosValorados();
    };

    window.addEventListener("horas-actualizadas", actualizar);
    window.addEventListener("notificaciones-actualizadas", actualizar);

    const interval = setInterval(() => {
      cargarNotificaciones();
    }, 4000);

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