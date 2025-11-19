import React, { useState } from "react";
import Swal from "sweetalert2";
import "../cardMiperfil/CardMiPerfil.css";

const CardMiPerfil = ({ usuario }) => {
  if (!usuario) return null;

  const [cursos, setCursos] = useState(usuario.cursos || []);
  const [nuevoCurso, setNuevoCurso] = useState("");

  const guardarCambios = (nuevosCursos) => {
    const usuarioActualizado = {
      ...usuario,
      cursos: nuevosCursos,
    };

    localStorage.setItem("usuarioLogueado", JSON.stringify(usuarioActualizado));
    setCursos(nuevosCursos);
  };

  const agregarCurso = () => {
    if (nuevoCurso.trim().length < 2) return;

    const nuevosCursos = [...cursos, nuevoCurso];
    guardarCambios(nuevosCursos);
    setNuevoCurso("");
  };

  const editarCurso = (index) => {
    Swal.fire({
      title: "Editar curso",
      input: "text",
      inputValue: cursos[index],
      showCancelButton: true,
      confirmButtonText: "Guardar",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        const nuevosCursos = [...cursos];
        nuevosCursos[index] = result.value;
        guardarCambios(nuevosCursos);
      }
    });
  };

  const eliminarCurso = (index) => {
    if (cursos.length === 1) {
      Swal.fire({
        icon: "warning",
        title: "No puedes eliminar todos los cursos",
        text: "Debes dejar al menos uno.",
      });
      return;
    }

    Swal.fire({
      title: "¿Eliminar curso?",
      text: "Esta acción no se puede revertir.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Eliminar",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        const nuevosCursos = cursos.filter((_, i) => i !== index);
        guardarCambios(nuevosCursos);
      }
    });
  };

  return (
    <div className="perfil-card">

      <div className="perfil-header">
        {usuario.foto && (
          <img src={usuario.foto} alt="Foto de perfil" className="perfil-foto" />
        )}

        <div>
          <h3 className="perfil-nombre">{usuario.nombre}</h3>
          <p className="perfil-email">{usuario.email}</p>
        </div>
      </div>

      {usuario.acercaDeMi && (
        <>
          <h3>Acerca de mí</h3>
          <p className="descripcion">{usuario.acercaDeMi}</p>
        </>
      )}

      <div className="curso-input-perfil">
        <input
          type="text"
          placeholder="Agregar curso..."
          value={nuevoCurso}
          onChange={(e) => setNuevoCurso(e.target.value)}
        />
        <button className="boton" onClick={agregarCurso}>Agregar</button>
      </div>

      <div className="perfil-cursos">
        <h3>Cursos que dicta</h3>

        <div className="cursos-grid">
          {cursos.map((curso, index) => (
            <div className="curso-chip" key={index}>
              {curso}

              <div className="acciones">
                <button className="boton" onClick={() => editarCurso(index)}>
                  Editar
                </button>

                <button
                  className="boton eliminar"
                  onClick={() => eliminarCurso(index)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default CardMiPerfil;
