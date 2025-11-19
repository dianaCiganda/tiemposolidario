import React, { useState, useEffect } from "react";
import "../stiles/PanelHoras.css";
import Swal from "sweetalert2";

const PanelHoras = () => {
  // Estados de los inputs
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [dni, setDni] = useState("");
  const [horas, setHoras] = useState("");
  const [fecha, setFecha] = useState("");

  // Estado donde guardamos todas las horas del localStorage
  const [registros, setRegistros] = useState([]);

  // Cargar registros al iniciar
  useEffect(() => {
    const guardados = JSON.parse(localStorage.getItem("horasRegistradas")) || [];
    setRegistros(guardados);
  }, []);

  // Guardar en localStorage
  const guardarEnLocalStorage = (data) => {
    localStorage.setItem("horasRegistradas", JSON.stringify(data));
  };

  // Manejar envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nombre || !apellido || !dni || !horas || !fecha) {
      Swal.fire("Por favor completa todos los campos.");
      return;
    }

    const nuevoRegistro = {
      id: Date.now(),
      nombre,
      apellido,
      dni,
      horas,
      fecha,
    };

    const nuevosRegistros = [...registros, nuevoRegistro];
    setRegistros(nuevosRegistros);
    guardarEnLocalStorage(nuevosRegistros);

    // Limpiar formulario
    setNombre("");
    setApellido("");
    setDni("");
    setHoras("");
    setFecha("");

    Swal.fire("Horas registradas correctamente.");
  };

  return (
    <>
      <div className="panel-horas-wrapper">
        <div className="panel-horas-card">
          <h2 className="panel-horas-titulo">⏰ Registrar Horas</h2>

          <form className="panel-form" onSubmit={handleSubmit}>
            <label>Nombre del alumno</label>
            <input
              type="text"
              placeholder="Nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />

            <label>Apellido</label>
            <input
              type="text"
              placeholder="Apellido"
              value={apellido}
              onChange={(e) => setApellido(e.target.value)}
            />

            <label>DNI</label>
            <input
              type="text"
              placeholder="DNI"
              value={dni}
              onChange={(e) => setDni(e.target.value)}
            />

            <label>Cantidad de horas</label>
            <input
              type="number"
              placeholder="Ej: 3"
              value={horas}
              onChange={(e) => setHoras(e.target.value)}
            />

            <label>Fecha</label>
            <input
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
            />

            <button type="submit" className="agregar-btn">
              ➕ Agregar horas
            </button>
          </form>
        </div>
      </div>

    {/* TABLA DE HORAS REGISTRADAS */}
<div className="tabla-container">
  <h3>📋 Horas Registradas</h3>

  {registros.length === 0 ? (
    <p className="sin-registros">No hay registros aún.</p>
  ) : (
    <div className="tabla-responsive">
      <table className="tabla-horas">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>DNI</th>
            <th>Horas</th>
            <th>Fecha</th>
          </tr>
        </thead>

        <tbody>
          {registros.map((r) => (
            <tr key={r.id}>
              <td data-label="Nombre">{r.nombre}</td>
              <td data-label="Apellido">{r.apellido}</td>
              <td data-label="DNI">{r.dni}</td>
              <td data-label="Horas">{r.horas}</td>
              <td data-label="Fecha">{r.fecha}</td>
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