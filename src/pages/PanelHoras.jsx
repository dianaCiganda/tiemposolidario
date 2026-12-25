import React, { useState, useEffect } from "react";
import "../stiles/PanelHoras.css";
import Swal from "sweetalert2";

const API_URL =
  import.meta.env.VITE_API_URL || "https://proyectofinal-1-qzvx.onrender.com";

const PanelHoras = ({ dniActual }) => {
  const [alumnoNombre, setAlumnoNombre] = useState("");
  const [alumnoApellido, setAlumnoApellido] = useState("");
  const [alumnoDni, setAlumnoDni] = useState("");
  const [horas, setHoras] = useState("");
  const [fecha, setFecha] = useState("");
  const [horasBrindadas, setHorasBrindadas] = useState([]);
  const [horasRecibidas, setHorasRecibidas] = useState([]);
  const [saldoBilletera, setSaldoBilletera] = useState(undefined);
  const [enviando, setEnviando] = useState(false);

  const usuario = JSON.parse(localStorage.getItem("usuarioLogueado"));
  const token = localStorage.getItem("token");

  const authHeaders = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  // =========================
  // HORAS
  // =========================
  const obtenerHoras = async () => {
    try {
      if (!usuario?.id) return;

      const response = await fetch(`${API_URL}/registro-horas/${usuario.id}`, {
        headers: authHeaders,
      });

      if (!response.ok) {
        setHorasBrindadas([]);
        setHorasRecibidas([]);
        return;
      }

      const data = await response.json();
      setHorasBrindadas(data.brindadas || []);
      setHorasRecibidas(data.recibidas || []);
    } catch (error) {
      console.error("Error obteniendo horas:", error);
    }
  };

  // =========================
  // BILLETERA
  // =========================
  const obtenerBilletera = async () => {
    try {
      if (!usuario?.id) return;

      const response = await fetch(
        `${API_URL}/billetera/usuario/${usuario.id}`,
        {
          headers: authHeaders,
        }
      );

      if (!response.ok) return;

      const data = await response.json();
      if (typeof data?.saldo === "number") {
        setSaldoBilletera(data.saldo);
      }
    } catch (error) {
      console.error("Error obteniendo billetera:", error);
    }
  };

  // =========================
  // EFFECT
  // =========================
  useEffect(() => {
    obtenerHoras();
    obtenerBilletera();

    const actualizar = () => {
      obtenerHoras();
      obtenerBilletera();
    };

    window.addEventListener("horas-actualizadas", actualizar);
    return () => window.removeEventListener("horas-actualizadas", actualizar);
  }, []);

  // =========================
  // SUBMIT
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (enviando) return;

    setEnviando(true);

    try {
      // 1. Buscar receptor por DNI
      const responseUsuario = await fetch(
        `${API_URL}/usuarios/dni/${alumnoDni.trim()}`,
        {
          headers: authHeaders,
        }
      );

      if (!responseUsuario.ok) {
        throw new Error("Usuario no encontrado con ese DNI");
      }

      const receptor = await responseUsuario.json();

      // 2. Registrar horas
      const response = await fetch(`${API_URL}/registro-horas`, {
        method: "POST",
        headers: authHeaders,
        body: JSON.stringify({
          fecha,
          horas: Number(horas),
          emisor_id: Number(usuario.id),
          receptor_id: Number(receptor.id),
        }),
      });

      const textoRespuesta = await response.text();
      let data = {};
      try {
        data = textoRespuesta ? JSON.parse(textoRespuesta) : {};
      } catch {
        data = { message: textoRespuesta };
      }

      if (!response.ok) {
        throw new Error(data.message || "Error al registrar horas");
      }

      const horasRegistradas = horas;

      // 3. Limpiar formulario y refrescar datos
      setAlumnoNombre("");
      setAlumnoApellido("");
      setAlumnoDni("");
      setHoras("");
      setFecha("");

      obtenerHoras();
      obtenerBilletera();
      window.dispatchEvent(new Event("horas-actualizadas"));

      // 4. Mostrar SweetAlert de éxito
      Swal.fire({
        icon: "success",
        title: "Horas registradas",
        text: `Se registraron ${horasRegistradas} hora(s) correctamente.`,
        confirmButtonText: "Aceptar",
        target: document.body,
        customClass: {
          container: "swal-encima-de-todo",
        },
      });
    } catch (error) {
      console.error("Error en handleSubmit:", error);

      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message || "No se pudieron registrar las horas",
        confirmButtonText: "Aceptar",
        target: document.body,
        customClass: {
          container: "swal-encima-de-todo",
        },
      });
    } finally {
      setEnviando(false);
    }
  };

  // =========================
  // RENDER
  // =========================
  return (
    <div className="panel-horas-wrapper">
      <div className="panel-horas-card">
        <h2>⏰ Registrar horas</h2>

        <form onSubmit={handleSubmit} className="panel-form">
          <input
            placeholder="Nombre"
            value={alumnoNombre}
            onChange={(e) => setAlumnoNombre(e.target.value)}
            required
          />

          <input
            placeholder="Apellido"
            value={alumnoApellido}
            onChange={(e) => setAlumnoApellido(e.target.value)}
            required
          />

          <input
            placeholder="DNI"
            value={alumnoDni}
            onChange={(e) => setAlumnoDni(e.target.value)}
            required
          />

          <input
            placeholder="Horas"
            type="number"
            min="1"
            value={horas}
            onChange={(e) => setHoras(e.target.value)}
            required
          />

          <input
            type="date"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            required
          />

          <button type="submit" className="agregar-btn" disabled={enviando}>
            {enviando ? "Registrando..." : "➕ Registrar horas"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PanelHoras;