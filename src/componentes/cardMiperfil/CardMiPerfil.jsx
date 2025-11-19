import React, { useState } from "react";
import Swal from "sweetalert2";
import "../cardMiperfil/CardMiPerfil.css";

const CardMiPerfil = ({ usuario }) => { //recibe un prompt usuario, si no existe retorna nulo
  if (!usuario) return null;

  const [cursos, setCursos] = useState(usuario.cursos || []); //crea un estado para cursos, cargado con el curso que el usuario registra o si no deja el array vacio
  const [nuevoCurso, setNuevoCurso] = useState(""); //crea un estado para nuevos cursos, que por defecto esta vacio

  const guardarCambios = (nuevosCursos) => { //deja acentado el curso que el usuario registro 
    const usuarioActualizado = {
      ...usuario,
      cursos: nuevosCursos,
    };

    localStorage.setItem("usuarioLogueado", JSON.stringify(usuarioActualizado));
    setCursos(nuevosCursos); //guarda en el localStorage el usuario actualizado y setea nuevos cursos
  };

  const agregarCurso = () => { // el trim quita los espacios en blanco al inicio y final de un texto
    if (nuevoCurso.trim().length < 2) return; //comprueba que escribas un curso real

    const nuevosCursos = [...cursos, nuevoCurso];  //actualiza los nuevos cursos
    guardarCambios(nuevosCursos);
    setNuevoCurso("");
  };

const editarCurso = async (index) => { //edita y guarda cursos
  const result = await Swal.fire({
    title: "Editar curso",
    input: "text",
    inputValue: cursos[index],
    showCancelButton: true,
    confirmButtonText: "Guardar",
    cancelButtonText: "Cancelar",
  });

  if (!result.isConfirmed) return;

  const nuevoNombre = result.value.trim(); //guarda el nombre de un nuevo curso
  if (nuevoNombre.length < 2) return;

  guardarCambios(
    cursos.map((curso, i) => (i === index ? nuevoNombre : curso))
  );
};

  const eliminarCurso = (index) => {  //elimina cursos y deja uno
    if (cursos.length === 1) {
      Swal.fire({
        icon: "warning",
        title: "No puedes eliminar todos los cursos",
        text: "Debes dejar al menos uno.",
      });
      return;
    }

    Swal.fire({       //es un alert para confirmar que lo vas a elminar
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
