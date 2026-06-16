import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import "../cardMiperfil/CardMiPerfil.css";

const API_URL = `${import.meta.env.VITE_API_URL}/cursos`;

const CardMiPerfil = ({ usuario }) => {

  if (!usuario) return null;

  const [cursos, setCursos] = useState([]);
  const [nuevoCurso, setNuevoCurso] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {

    if (usuario.cursos) {

      setCursos(usuario.cursos);

    }

  }, [usuario]);

  // =========================
  // AGREGAR CURSO
  // =========================

  const agregarCurso = async () => {

    if (nuevoCurso.trim().length < 2) {

      Swal.fire({
        icon: "warning",
        title: "Curso inválido",
        text: "Debe tener al menos 2 caracteres",
      });

      return;
    }

    try {

      const response = await fetch(
        `${API_URL}/${usuario.id}`,
        {
          method: "POST",

          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            cursos: [
              {
                nombre_curso: nuevoCurso,
              },
            ],
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {

        throw new Error(
          data.message || "Error al agregar curso"
        );

      }

      const cursosNuevos =
        Array.isArray(data)
          ? data
          : [data];

      setCursos((prev) => [
        ...prev,
        ...cursosNuevos,
      ]);

      setNuevoCurso("");

      Swal.fire({
        icon: "success",
        title: "Curso agregado",
      });

    } catch (error) {

      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message,
      });

    }
  };

  // =========================
  // EDITAR CURSO
  // =========================

  const editarCurso = async (curso) => {

    const result = await Swal.fire({
      title: "Editar curso",
      input: "text",
      inputValue: curso.nombre_curso,
      showCancelButton: true,
      confirmButtonText: "Guardar",
      cancelButtonText: "Cancelar",
    });

    if (!result.isConfirmed) return;

    const nuevoNombre =
      result.value.trim();

    if (nuevoNombre.length < 2) {

      Swal.fire({
        icon: "warning",
        title: "Nombre inválido",
      });

      return;
    }

    try {

      const response = await fetch(
        `${API_URL}/${curso.id}`,
        {
          method: "PUT",

          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            nombre_curso: nuevoCurso,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {

        throw new Error(
          data.message || "Error al editar"
        );

      }

      const nuevosCursos =
        cursos.map((c) =>
          c.id === curso.id
            ? data
            : c
        );

      setCursos(nuevosCursos);

      Swal.fire({
        icon: "success",
        title: "Curso actualizado",
      });

    } catch (error) {

      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message,
      });

    }
  };

  // =========================
  // ELIMINAR CURSO
  // =========================

  const eliminarCurso = async (curso) => {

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

    const result = await Swal.fire({
      title: "¿Eliminar curso?",
      text:
        "Esta acción no se puede revertir.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Eliminar",
      cancelButtonText: "Cancelar",
    });

    if (!result.isConfirmed) return;

    try {

      const response = await fetch(
        `${API_URL}/${curso.id}`,
        {
          method: "DELETE",

          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {

        const data =
          await response.json();

        throw new Error(
          data.message ||
          "Error al eliminar"
        );
      }

      const nuevosCursos =
        cursos.filter(
          (c) => c.id !== curso.id
        );

      setCursos(nuevosCursos);

      Swal.fire({
        icon: "success",
        title: "Curso eliminado",
      });

    } catch (error) {

      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message,
      });

    }
  };

  return (


    <div className="perfil-card">

      <div className="perfil-header">
        <div>

          <h3 className="perfil-nombre">
            {usuario.nombre} {usuario.apellido}
          </h3>

          <p className="perfil-email">
            {usuario.correo}
          </p>

        </div>

        <div className="perfil-foto-navbar">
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
        </div>
      </div>

      <div className="perfil-acerca">

        <h3>Acerca de mí</h3>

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
          onClick={agregarCurso}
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

            cursos.map((curso) => (

              <div
                className="curso-chip"
                key={curso.id}
              >

                {curso.nombre_curso}

                <div className="acciones">

                  <button
                    className="boton"
                    onClick={() =>
                      editarCurso(
                        curso
                      )
                    }
                  >
                    Editar
                  </button>

                  <button
                    className="boton eliminar"
                    onClick={() =>
                      eliminarCurso(
                        curso
                      )
                    }
                  >
                    Eliminar
                  </button>

                </div>

              </div>

            ))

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