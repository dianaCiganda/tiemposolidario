import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import "../cardMiperfil/CardMiPerfil.css";

const API_URL = `${import.meta.env.VITE_API_URL}/cursos`;

const CardMiPerfil = ({ usuario, onUsuarioActualizado }) => {
  const [cursos, setCursos] = useState([]);
  const [nuevoCurso, setNuevoCurso] = useState("");
  const [cargando, setCargando] = useState(false);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (usuario?.cursos) {
      setCursos(usuario.cursos);
    }
  }, [usuario]);

  if (!usuario) return null;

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

    if (cursos.length >= 10) {
      Swal.fire({
        icon: "warning",
        title: "Máximo alcanzado",
        text: "Solo puedes tener hasta 10 cursos.",
      });
      return;
    }

    setCargando(true);

    try {
      const response = await fetch(
        `${API_URL}/${usuario.id}/uno`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            nombre_curso: nuevoCurso.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Error al agregar curso");
      }

      const cursoNuevo = data;

      const nuevosCursos = [...cursos, cursoNuevo];

      setCursos(nuevosCursos);
      setNuevoCurso("");

      if (onUsuarioActualizado) {
        onUsuarioActualizado({
          ...usuario,
          cursos: nuevosCursos,
        });
      }

      Swal.fire({
        icon: "success",
        title: "Curso agregado",
        timer: 1500,
        showConfirmButton: false,
      });

    } catch (error) {
      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message,
      });

    } finally {
      setCargando(false);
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
      inputValidator: (value) => {
        if (!value || value.trim().length < 2) {
          return "Debe ingresar un nombre válido";
        }
      },
    });

    if (!result.isConfirmed) return;

    setCargando(true);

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
            nombre_curso: result.value.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Error al editar");
      }

      const nuevosCursos = cursos.map((c) =>
        c.id === curso.id
          ? {
              ...c,
              nombre_curso: result.value.trim(),
            }
          : c
      );

      setCursos(nuevosCursos);

      if (onUsuarioActualizado) {
        onUsuarioActualizado({
          ...usuario,
          cursos: nuevosCursos,
        });
      }

      Swal.fire({
        icon: "success",
        title: "Curso actualizado",
        timer: 1500,
        showConfirmButton: false,
      });

    } catch (error) {

      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message,
      });

    } finally {
      setCargando(false);
    }
  };

  // =========================
  // ELIMINAR CURSO
  // =========================
  const eliminarCurso = async (curso) => {

    if (cursos.length <= 1) {
      Swal.fire({
        icon: "warning",
        title: "Debes conservar al menos un curso",
      });
      return;
    }

    const result = await Swal.fire({
      title: "¿Eliminar curso?",
      text: curso.nombre_curso,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Eliminar",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#d33",
    });

    if (!result.isConfirmed) return;

    setCargando(true);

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
        const data = await response.json();
        throw new Error(data.message || "Error al eliminar");
      }

      const nuevosCursos = cursos.filter(
        (c) => c.id !== curso.id
      );

      setCursos(nuevosCursos);

      if (onUsuarioActualizado) {
        onUsuarioActualizado({
          ...usuario,
          cursos: nuevosCursos,
        });
      }

      Swal.fire({
        icon: "success",
        title: "Curso eliminado",
        timer: 1500,
        showConfirmButton: false,
      });

    } catch (error) {

      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message,
      });

    } finally {
      setCargando(false);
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

          <p className="perfil-cursos-count">
            Cursos: {cursos.length}/10
          </p>
        </div>

        <div className="perfil-foto-navbar">
          <img
            src={
              usuario.foto && usuario.foto.trim() !== ""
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
          {usuario.acercaDeMi && usuario.acercaDeMi.trim() !== ""
            ? usuario.acercaDeMi
            : "Este usuario todavía no agregó una descripción."}
        </p>
      </div>

      <div className="curso-input-perfil">
        <input
          type="text"
          placeholder="Agregar curso..."
          value={nuevoCurso}
          onChange={(e) => setNuevoCurso(e.target.value)}
          disabled={cargando || cursos.length >= 10}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              agregarCurso();
            }
          }}
        />

        <button
          className="boton"
          onClick={agregarCurso}
          disabled={cargando || cursos.length >= 10}
        >
          {cargando ? "Cargando..." : "Agregar"}
        </button>
      </div>

      <div className="perfil-cursos">
        <h3>
          Cursos que dicta ({cursos.length}/10)
        </h3>

        <div className="cursos-grid">
          {cursos.length > 0 ? (
            cursos.map((curso) => (
              <div
                key={curso.id}
                className="curso-chip"
              >
                <span className="curso-nombre">
                  {curso.nombre_curso}
                </span>

                <div className="acciones">

                  <button
                    className="boton editar"
                    onClick={() => editarCurso(curso)}
                    disabled={cargando}
                  >
                    Editar
                  </button>

                  <button
                    className="boton eliminar"
                    onClick={() => eliminarCurso(curso)}
                    disabled={cargando}
                  >
                    Eliminar
                  </button>

                </div>
              </div>
            ))
          ) : (
            <p className="sin-cursos">
              No hay cursos cargados.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CardMiPerfil;