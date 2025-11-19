import React, { useState, useEffect } from "react";
import "../../stiles/MiPerfil.css";
import "../cardMiperfil/CardMiPerfil.css";
import Swal from "sweetalert2";
const CardMiPerfil = ({ usuario }) => {
  if (!usuario) return null;
  // :uno: Cargar cursos desde localStorage si existen
  const cursosGuardados = JSON.parse(localStorage.getItem("cursosUsuario")) || usuario.cursos || [];
  const [cursos, setCursos] = useState(cursosGuardados);
  const [nuevoCurso, setNuevoCurso] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [cursoEditado, setCursoEditado] = useState("");
  // :dos: Guardar en localStorage cada vez que cambian los cursos
  useEffect(() => {
    localStorage.setItem("cursosUsuario", JSON.stringify(cursos));
  }, [cursos]);
  // AGREGAR CURSO
  const agregarCurso = () => {
    if (!nuevoCurso.trim()) return;
    setCursos([...cursos, nuevoCurso]);
    setNuevoCurso("");
  };
  // ELIMINAR CURSO (evita borrar el último)
  const eliminarCurso = (index) => {
  if (cursos.length === 1) {
    Swal.fire({
      icon: "warning",
      title: "No podés eliminar todos los cursos",
      text: "Debe quedar al menos un curso en tu perfil. Edita el actual",
      confirmButtonText: "Entendido",
      confirmButtonColor: "#8E44AD"
    });
    return;
  }
  // Eliminación normal
  setCursos(cursos.filter((_, i) => i !== index));
};

  // EDITAR CURSO
  const iniciarEdicion = (index) => {
    setEditIndex(index);
    setCursoEditado(cursos[index]);
  };
  const guardarEdicion = () => {
    const cursosActualizados = [...cursos];
    cursosActualizados[editIndex] = cursoEditado;
    setCursos(cursosActualizados);
    setEditIndex(null);
    setCursoEditado("");
  };
  return (
    <div className="card-perfil">
      <div className="card-info">
        {/* FOTO */}
        {usuario.foto && (
          <img
            src={usuario.foto}
            alt="Foto de perfil"
            className="card-foto"
          />
        )}
        {/* DATOS PERSONALES */}
        <h3>{usuario.nombre} {usuario.apellido}</h3>
        <p><strong>Email:</strong> {usuario.email}</p>
        <p><strong>DNI:</strong> {usuario.dni}</p>
        <p><strong>Acerca de mí:</strong> {usuario.acercaDeMi}</p>
        {/* CURSOS */}
        <h4>Cursos que brindás:</h4>
        {/* AGREGAR CURSO */}
        <div className="curso-input-perfil">
          <input
            type="text"
            placeholder="Nuevo curso..."
            value={nuevoCurso}
            onChange={(e) => setNuevoCurso(e.target.value)}
          />
          <button className="boton" onClick={agregarCurso}>
            Agregar
          </button>
        </div>
        <ul>
          {cursos.map((curso, index) => (
            <li key={index} className="curso-item">
              {editIndex === index ? (
                <input
                  type="text"
                  value={cursoEditado}
                  onChange={(e) => setCursoEditado(e.target.value)}
                  className="curso-input-editar"
                />
              ) : (
                <span>• {curso}</span>
              )}
              <div className="botones-curso">
                {editIndex === index ? (
                  <button className="boton" onClick={guardarEdicion}>
                    Guardar
                  </button>
                ) : (
                  <button className="boton" onClick={() => iniciarEdicion(index)}>
                    Editar
                  </button>
                )}
                <button
                  className="boton eliminar"
                  onClick={() => eliminarCurso(index)}
                
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
export default CardMiPerfil;