import React, { useState, useEffect } from "react";
import "../stiles/PanelHoras.css";
import Swal from "sweetalert2";

const PanelHoras = ({ dniActual }) => {
  if (!dniActual) {
    return (
      <div className="error-dni">
        ⚠️ Error: No se recibió el DNI del usuario actual.
      </div>
    );
  }

  // ------------------------------
  // ESTADOS
  // ------------------------------
  const [alumnoNombre, setAlumnoNombre] = useState("");
  const [alumnoApellido, setAlumnoApellido] = useState("");
  const [alumnoDni, setAlumnoDni] = useState("");

  const [horas, setHoras] = useState("");
  const [fecha, setFecha] = useState("");

  const [horasBrindadas, setHorasBrindadas] = useState([]);
  const [horasRecibidas, setHorasRecibidas] = useState([]);

  // ------------------------------
  // BILLETERA
  // ------------------------------
  const [saldoHoras, setSaldoHoras] = useState(0);

  // ------------------------------
  // CARGAR REGISTROS
  // ------------------------------
  useEffect(() => {
    const guardados = JSON.parse(localStorage.getItem("horasRegistradas")) || [];

    // Horas dadas por este instructor
    const dadas = guardados.filter((r) => r.instructorDni === dniActual);

    // Horas recibidas por este alumno
    const recibidas = guardados.filter((r) => r.alumnoDni === dniActual);

    setHorasBrindadas(dadas);
    setHorasRecibidas(recibidas);
  }, [dniActual]);

  // ------------------------------
  // CALCULAR SALDO DE BILLETERA
  // ------------------------------
  useEffect(() => {
    const totalBrindadas = horasBrindadas.reduce(
      (acc, r) => acc + Number(r.horas),
      0
    );

    const totalRecibidas = horasRecibidas.reduce(
      (acc, r) => acc - Number(r.horas),
      0
    );

    let saldoFinal = totalBrindadas + totalRecibidas;

    // Límite mínimo -3
    if (saldoFinal < -3) saldoFinal = -3;

    setSaldoHoras(saldoFinal);

    // Guardar en localStorage para la billetera
    localStorage.setItem("saldoHoras", saldoFinal);
  }, [horasBrindadas, horasRecibidas]);

  // ------------------------------
  // FUNCIONES AUXILIARES
  // ------------------------------
  const guardarRegistros = (data) => {
    localStorage.setItem("horasRegistradas", JSON.stringify(data));
  };

  const guardarNotificacion = (dni, mensaje, idRegistro) => {
    const todas =
      JSON.parse(localStorage.getItem("notificacionesUsuario")) || [];

    const nueva = {
      id: Date.now(),
      dni,
      mensaje,
      idRegistro,
      leida: false,
      fecha: new Date().toLocaleString(),
      tipo: "horas",
      aprobada: false,
    };

    localStorage.setItem(
      "notificacionesUsuario",
      JSON.stringify([...todas, nueva])
    );

    window.dispatchEvent(new CustomEvent("notificaciones-actualizadas"));
  };

  // ------------------------------
  // REGISTRAR HORAS COMO INSTRUCTOR
  // ------------------------------
  const handleSubmit = (e) => {
  e.preventDefault();

  if (!alumnoNombre || !alumnoApellido || !alumnoDni || !horas || !fecha) {
    Swal.fire("Por favor completa todos los campos.");
    return;
  }

  // ---------------------------------------------
  // ⛔ VALIDAR SALDO DE BILLETERA DEL ALUMNO
  // ---------------------------------------------
  const billetera = JSON.parse(localStorage.getItem("billeteraHoras")) || [];

  const billeteraAlumno = billetera.find(
    (b) => Number(b.dni) === Number(alumnoDni)
  );

  if (billeteraAlumno && billeteraAlumno.saldo < 0) {
    Swal.fire({
      icon: "error",
      title: "El alumno está en saldo negativo ❌",
      text: "No se pueden agregar más horas hasta que el alumno regularice su billetera.",
    });
    return;
  }
  // ---------------------------------------------

  const usuario = JSON.parse(localStorage.getItem("usuarioLogueado"));

  const nuevoRegistro = {
    id: Date.now(),

    instructorDni: dniActual,
    instructorNombre: usuario.nombre,
    instructorApellido: usuario.apellido,

    alumnoNombre,
    alumnoApellido,
    alumnoDni,

    horas: Number(horas),
    fecha,
    estado: "pendiente",
  };

  const guardados =
    JSON.parse(localStorage.getItem("horasRegistradas")) || [];

  const actualizados = [...guardados, nuevoRegistro];

  guardarRegistros(actualizados);

  // Actualizar tablas
  setHorasBrindadas(actualizados.filter((r) => r.instructorDni === dniActual));
  setHorasRecibidas(actualizados.filter((r) => r.alumnoDni === dniActual));

  // Notificación
  guardarNotificacion(
    alumnoDni,
    `Recibiste ${horas} hora/s de ${usuario.nombre} ${usuario.apellido}.`,
    nuevoRegistro.id
  );

  // Reset
  setAlumnoNombre("");
  setAlumnoApellido("");
  setAlumnoDni("");
  setHoras("");
  setFecha("");

  Swal.fire("Horas registradas correctamente.");
};

  return (
    <>
      {/* SALDO EN PANEL */}
      <div className="saldo-horas-box">
        <h3>💳 Saldo actual: {saldoHoras} hs</h3>
      </div>

      <div className="panel-horas-wrapper">
        <div className="panel-horas-card">
          <h2 className="panel-horas-titulo">⏰ Registrar horas brindadas</h2>

          <form className="panel-form" onSubmit={handleSubmit}>
            <label>Nombre del alumno</label>
            <input
              value={alumnoNombre}
              onChange={(e) => setAlumnoNombre(e.target.value)}
            />

            <label>Apellido del alumno</label>
            <input
              value={alumnoApellido}
              onChange={(e) => setAlumnoApellido(e.target.value)}
            />

            <label>DNI del alumno</label>
            <input
              value={alumnoDni}
              onChange={(e) => setAlumnoDni(e.target.value)}
              type="number"
            />

            <label>Horas</label>
            <input
              value={horas}
              onChange={(e) => setHoras(e.target.value)}
              type="number"
            />

            <label>Fecha</label>
            <input
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              type="date"
            />

            <button type="submit" className="agregar-btn">
              ➕ Registrar horas
            </button>
          </form>
        </div>
      </div>

      {/* HORAS BRINDADAS */}
      <div className="tabla-container">
        <h3>📘 Horas brindadas como instructor</h3>

        {horasBrindadas.length === 0 ? (
          <p className="sin-registros">No has registrado horas todavía.</p>
        ) : (
          <div className="tabla-responsive">
            <table className="tabla-horas">
              <thead>
                <tr>
                  <th>Alumno</th>
                  <th>DNI</th>
                  <th>Horas</th>
                  <th>Fecha</th>
                  <th>Estado</th>
                </tr>
              </thead>

              <tbody>
                {horasBrindadas.map((r) => (
                  <tr key={r.id}>
                    <td>
                      {r.alumnoNombre} {r.alumnoApellido}
                    </td>
                    <td>{r.alumnoDni}</td>
                    <td>{r.horas}</td>
                    <td>{r.fecha}</td>
                    <td>
                      {r.estado === "pendiente"
                        ? "⏳ Pendiente"
                        : "✔️ Aprobada"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* HORAS RECIBIDAS */}
      <div className="tabla-container">
        <h3>📗 Horas recibidas como alumno</h3>

        {horasRecibidas.length === 0 ? (
          <p className="sin-registros">
            Aún no recibiste horas de ningún instructor.
          </p>
        ) : (
          <div className="tabla-responsive">
            <table className="tabla-horas">
              <thead>
                <tr>
                  <th>Instructor</th>
                  <th>Horas</th>
                  <th>Fecha</th>
                  <th>Estado</th>
                </tr>
              </thead>

              <tbody>
                {horasRecibidas.map((r) => (
                  <tr key={r.id}>
                    <td>
                      {r.instructorNombre} {r.instructorApellido}
                      <br />
                      <small>DNI: {r.instructorDni}</small>
                    </td>
                    <td>{r.horas}</td>
                    <td>{r.fecha}</td>
                    <td>
                      {r.estado === "pendiente"
                        ? "⏳ Por aceptar"
                        : "✔️ Aprobada"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
};

export default PanelHoras;