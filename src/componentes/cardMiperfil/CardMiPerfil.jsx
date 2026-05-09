import React, { useState } from "react";
import Swal from "sweetalert2";
import "../cardMiperfil/CardMiPerfil.css";

const CardMiPerfil = ({ usuario }) => {

  // =========================
  // VALIDACIÓN
  // =========================

  if (!usuario) return null;

  // =========================
  // STATES
  // =========================

  const [cursos, setCursos] =
    useState(usuario.cursos || []);

  const [nuevoCurso, setNuevoCurso] =
    useState("");

  // =========================
  // GUARDAR CAMBIOS
  // =========================

  const guardarCambios = (
    nuevosCursos
  ) => {

    const usuarioActualizado = {
      ...usuario,
      cursos: nuevosCursos,
    };

    localStorage.setItem(
      "usuarioLogueado",
      JSON.stringify(usuarioActualizado)
    );

    setCursos(nuevosCursos);

    console.log(usuarioActualizado);
  };

  // =========================
  // AGREGAR CURSO
  // =========================

  const agregarCurso = () => {

    if (
      nuevoCurso.trim().length < 2
    ) return;

    const nuevosCursos = [
      ...cursos,
      {
        nombre_curso:
          nuevoCurso,
      },
    ];

    guardarCambios(nuevosCursos);

    setNuevoCurso("");
  };

  // =========================
  // EDITAR CURSO
  // =========================

  const editarCurso = async (
    index
  ) => {

    const result =
      await Swal.fire({
        title: "Editar curso",
        input: "text",

        inputValue:
          cursos[index]
            .nombre_curso,

        showCancelButton: true,

        confirmButtonText:
          "Guardar",

        cancelButtonText:
          "Cancelar",
      });

    if (!result.isConfirmed)
      return;

    const nuevoNombre =
      result.value.trim();

    if (
      nuevoNombre.length < 2
    ) return;

    const nuevosCursos =
      cursos.map((curso, i) =>

        i === index
          ? {
              ...curso,

              nombre_curso:
                nuevoNombre,
            }
          : curso
      );

    guardarCambios(
      nuevosCursos
    );
  };

  // =========================
  // ELIMINAR CURSO
  // =========================

  const eliminarCurso = (
    index
  ) => {

    if (cursos.length === 1) {

      Swal.fire({
        icon: "warning",

        title:
          "No puedes eliminar todos los cursos",

        text:
          "Debes dejar al menos uno.",
      });

      return;
    }

    Swal.fire({
      title:
        "¿Eliminar curso?",

      text:
        "Esta acción no se puede revertir.",

      icon: "warning",

      showCancelButton: true,

      confirmButtonColor:
        "#d33",

      confirmButtonText:
        "Eliminar",

      cancelButtonText:
        "Cancelar",
    }).then((result) => {

      if (result.isConfirmed) {

        const nuevosCursos =
          cursos.filter(
            (_, i) =>
              i !== index
          );

        guardarCambios(
          nuevosCursos
        );
      }
    });
  };

  // =========================
  // RENDER
  // =========================

  return (

    <div className="perfil-card">

      <div className="perfil-header">

        <img
          src={
            usuario.foto &&
            usuario.foto.trim() !== ""
              ? usuario.foto
              : "https://i.imgur.com/Xrl7lYV.png"
          }
          alt="Foto de perfil"
          className="perfil-foto"
        />

        <div>

          <h3 className="perfil-nombre">
            {usuario.nombre} {usuario.apellido}
          </h3>

          <p className="perfil-email">
            {usuario.correo}
          </p>

        </div>

      </div>

      <div className="perfil-acerca">

        <h3>
          Acerca de mí
        </h3>

        <p className="descripcion">

          {usuario.acercaDeMi &&
          usuario.acercaDeMi.trim() !== ""
            ? usuario.acercaDeMi
            : "Este usuario todavía no agregó una descripción."}

        </p>

      </div>

      <div className="curso-input-perfil">

        <input
          type="text"
          placeholder="Agregar curso..."
          value={nuevoCurso}
          onChange={(e) =>
            setNuevoCurso(
              e.target.value
            )
          }
        />

        <button
          className="boton"
          onClick={
            agregarCurso
          }
        >
          Agregar
        </button>

      </div>

      <div className="perfil-cursos">

        <h3>
          Cursos que dicta
        </h3>

        <div className="cursos-grid">

          {cursos.length > 0 ? (

            cursos.map(
              (
                curso,
                index
              ) => (

                <div
                  className="curso-chip"
                  key={index}
                >

                  {curso.nombre_curso}

                  <div className="acciones">

                    <button
                      className="boton"
                      onClick={() =>
                        editarCurso(
                          index
                        )
                      }
                    >
                      Editar
                    </button>

                    <button
                      className="boton eliminar"
                      onClick={() =>
                        eliminarCurso(
                          index
                        )
                      }
                    >
                      Eliminar
                    </button>

                  </div>

                </div>
              )
            )

          ) : (

            <p>
              No hay cursos cargados.
            </p>

          )}

        </div>

      </div>

    </div>
  );
};

export default CardMiPerfil;