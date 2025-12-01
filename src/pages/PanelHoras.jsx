import React, { useState, useEffect } from "react";
import "../stiles/PanelHoras.css";
import Swal from "sweetalert2";

const PanelHoras = ({ dniActual }) => { //recibe el dni del usuario logeado
  if (!dniActual) {
    return (
      <div className="error-dni">
        ⚠️ Error: No se recibió el DNI del usuario actual.
      </div>
    );
  }
//los estados para todas las variables que utilizamos
  const [alumnoNombre, setAlumnoNombre] = useState("");
  const [alumnoApellido, setAlumnoApellido] = useState("");
  const [alumnoDni, setAlumnoDni] = useState("");

  const [horas, setHoras] = useState("");
  const [fecha, setFecha] = useState("");

  const [horasBrindadas, setHorasBrindadas] = useState([]);
  const [horasRecibidas, setHorasRecibidas] = useState([]);

  const [saldoHoras, setSaldoHoras] = useState(0);

  useEffect(() => { //guarda en la local las horas resgistradas
    const guardados = JSON.parse(localStorage.getItem("horasRegistradas")) || [];

    const dadas = guardados.filter((r) => r.instructorDni === dniActual);//compara el dni del instructor con el actual
    const recibidas = guardados.filter((r) => r.alumnoDni === dniActual);//compara el dni del alumno con el actual

    setHorasBrindadas(dadas);
    setHorasRecibidas(recibidas);
  }, [dniActual]);

  useEffect(() => { //el reduce toma todos los elementos del array y los convierte en un solo valor
    const totalBrindadas = horasBrindadas.reduce(
      (acc, r) => acc + Number(r.horas),
      0
    );
 //acc es un acumulador, suma todos los numeros y arranca desde cero
    const totalRecibidas = horasRecibidas.reduce(
      (acc, r) => acc - Number(r.horas),
      0
    );

    let saldoFinal = totalBrindadas + totalRecibidas;

    if (saldoFinal < -3) saldoFinal = -3; // admitimos solo -3 horas en negativo, para los usuarios que consumdn y no enseñan

    setSaldoHoras(saldoFinal); //actualiza el saldo de horas

    localStorage.setItem("saldoHoras", saldoFinal);
  }, [horasBrindadas, horasRecibidas]); // horas brindadas y recibidas van a cambiar y a medida que lo hagan, cambia el sentido del useefect

  const guardarRegistros = (data) => {
    localStorage.setItem("horasRegistradas", JSON.stringify(data));
  }; //gusrad las horas registradas en la localStorage

  const guardarNotificacion = (dni, mensaje, idRegistro) => {
    const todas = //guarda las notificaciones
      JSON.parse(localStorage.getItem("notificacionesUsuario")) || [];

    const nueva = { //nuevas notificaciones y sus parametros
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

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!alumnoNombre || !alumnoApellido || !alumnoDni || !horas || !fecha) {
      Swal.fire("Por favor completa todos los campos.");
      return;
    }

    const registros = JSON.parse(localStorage.getItem("horasRegistradas")) || [];

    // horas recibidas por el alumno
    const recibidasAlumno = registros
      .filter((r) => Number(r.alumnoDni) === Number(alumnoDni))
      .reduce((acc, r) => acc + Number(r.horas), 0);

    // horas brindadas por el alumno
    const brindadasAlumno = registros
      .filter((r) => Number(r.instructorDni) === Number(alumnoDni))
      .reduce((acc, r) => acc + Number(r.horas), 0);

    // Saldo actual
    let saldoAlumno = brindadasAlumno - recibidasAlumno;

    // si recibe estas horas, queda así:
    const saldoConNuevasHoras = saldoAlumno - Number(horas);

    // se limita el uso por fata de horas
    if (saldoConNuevasHoras < -3) {
      Swal.fire({
        icon: "error",
        title: "Límite superado ❌",
        text: `El alumno no puede recibir más horas porque superaría el límite negativo (-3). 
Saldo actual: ${saldoAlumno} hs  
Saldo con estas horas: ${saldoConNuevasHoras} hs`,
      });
      return;
    }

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

    const actualizados = [...registros, nuevoRegistro]; //a los registros le agrega los nuevos registros
    guardarRegistros(actualizados);

    setHorasBrindadas(actualizados.filter((r) => r.instructorDni === dniActual));//actauliza las horas brindadas por el instructor
    setHorasRecibidas(actualizados.filter((r) => r.alumnoDni === dniActual));//actualiza las horas recibidas como alumno

    guardarNotificacion(
      alumnoDni,
      `Recibiste ${horas} hora/s de ${usuario.nombre} ${usuario.apellido}.`,
      nuevoRegistro.id //mensaje que avisa horas recibidas
    );
    //setea todos los valores del formulario por defecto a vacio
    setAlumnoNombre("");
    setAlumnoApellido("");
    setAlumnoDni("");
    setHoras("");
    setFecha("");

    Swal.fire("Horas registradas correctamente.");
  };

  return (
    <>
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
                    <td>{r.alumnoNombre} {r.alumnoApellido}</td>
                    <td>{r.alumnoDni}</td>
                    <td>{r.horas}</td>
                    <td>{r.fecha}</td>
                    <td>{r.estado === "pendiente" ? "⏳ Pendiente" : "✔️ Aprobada"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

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
                    <td>{r.estado === "pendiente" ? "⏳ Por aceptar" : "✔️ Aprobada"}</td>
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
