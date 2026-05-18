import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../stiles/Registro.css";
import Swal from "sweetalert2";

const RegistroUsuario = ({ setIsLoggedIn }) => {

  const navigate = useNavigate();

  // =========================
  // STATES
  // =========================

  const [cursos, setCursos] = useState([]);
  const [nuevoCurso, setNuevoCurso] = useState("");

  const [foto, setFoto] = useState("");
  const [fotoPreview, setFotoPreview] = useState(null);

  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    dni: "",
    correo: "",
    contrasenia: "",
    fecha_de_nacimiento: "",
    acercaDeMi: "",
  });

  // =========================
  // INPUTS
  // =========================

  const handleonChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // =========================
  // FOTO BASE64
  // =========================

  const handleFoto = (e) => {

    const archivo = e.target.files[0];

    if (!archivo) return;

    const reader = new FileReader();

    reader.onloadend = () => {

      setFoto(reader.result);

      setFotoPreview(reader.result);
    };

    reader.readAsDataURL(archivo);
  };

  // =========================
  // AGREGAR CURSO
  // =========================

  const agregarCurso = () => {

    if (nuevoCurso.trim() === "") return;

    if (cursos.length >= 10) {

      Swal.fire({
        icon: "warning",
        title: "Máximo 10 cursos",
      });

      return;
    }

    setCursos([...cursos, nuevoCurso]);

    setNuevoCurso("");
  };

  // =========================
  // VALIDAR EDAD
  // =========================

  const esMayorDe18 = (fechaNac) => {

    const hoy = new Date();

    const nacimiento = new Date(fechaNac);

    let edad =
      hoy.getFullYear() - nacimiento.getFullYear();

    const mes =
      hoy.getMonth() - nacimiento.getMonth();

    if (
      mes < 0 ||
      (
        mes === 0 &&
        hoy.getDate() < nacimiento.getDate()
      )
    ) {
      edad--;
    }

    return edad >= 18;
  };

  // =========================
  // SUBMIT
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault();

    // =========================
    // VALIDACIONES
    // =========================

    if (
      !formData.nombre ||
      !formData.apellido ||
      !formData.dni ||
      !formData.correo ||
      !formData.contrasenia ||
      !formData.fecha_de_nacimiento ||
      !formData.acercaDeMi ||
      !foto ||
      cursos.length === 0
    ) {

      Swal.fire({
        icon: "warning",
        title: "Debe completar todos los campos",
      });

      return;
    }

    // =========================
    // VALIDAR DNI
    // =========================

    if (formData.dni.length < 7) {

      Swal.fire({
        icon: "warning",
        title: "DNI inválido",
        text: "Ingrese un DNI válido",
      });

      return;
    }

    // =========================
    // CONTRASEÑA
    // =========================

    if (
      formData.contrasenia.length < 6 ||
      !/[A-Z]/.test(formData.contrasenia)
    ) {

      Swal.fire({
        icon: "warning",
        title: "Contraseña inválida",
        text: "Debe contener al menos 6 caracteres y una mayúscula",
      });

      return;
    }

    // =========================
    // MAYOR DE EDAD
    // =========================

    if (!esMayorDe18(formData.fecha_de_nacimiento)) {

      Swal.fire({
        icon: "error",
        title: "Debés ser mayor de 18 años",
      });

      return;
    }

    try {

      // =========================
      // CREAR USUARIO
      // =========================

      const responseUsuario = await fetch(
        "http://localhost:3000/usuarios",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            nombre: formData.nombre,
            apellido: formData.apellido,
            dni: formData.dni,
            correo: formData.correo,
            contrasenia: formData.contrasenia,
            fecha_de_nacimiento:
              formData.fecha_de_nacimiento,
            acercaDeMi:
              formData.acercaDeMi,
            foto: foto,
          }),
        }
      );

      // =========================
      // ERROR BACKEND
      // =========================

      if (!responseUsuario.ok) {

        const errorData =
          await responseUsuario.json();

        console.log(errorData);

        throw new Error(
          JSON.stringify(errorData)
        );
      }

      const usuarioCreado =
        await responseUsuario.json();

      // =========================
      // CREAR CURSOS
      // =========================

      const cursosFormateados = cursos.map(
        (curso) => ({
          nombre_curso: curso,
        })
      );

      const responseCursos = await fetch(
        `http://localhost:3000/cursos/${usuarioCreado.id}`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            cursos: cursosFormateados,
          }),
        }
      );

      // =========================
      // ERROR CURSOS
      // =========================

      if (!responseCursos.ok) {

        const errorCursos =
          await responseCursos.json();

        console.log(errorCursos);

        throw new Error(
          JSON.stringify(errorCursos)
        );
      }

      const cursosGuardados =
        await responseCursos.json();

      // =========================
      // GUARDAR LOGIN
      // =========================

      const usuarioCompleto = {
        ...usuarioCreado,
        cursos: cursosGuardados,
      };

      localStorage.setItem(
        "usuarioLogueado",
        JSON.stringify(usuarioCompleto)
      );

      localStorage.setItem(
        "isLoggedIn",
        "true"
      );

      setIsLoggedIn(true);

      Swal.fire({
        icon: "success",
        title: "Registro exitoso",
      });

      navigate("/miperfil");

    } catch (error) {

      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Error backend",
        text: error.message,
      });
    }
  };

  return (
    <>
      <p className="texto-registro">
        Creá tu perfil para enseñar,
        aprender y conectar con otras personas.
        <br />
        ¡Registrate y empezá a intercambiar horas solidarias!
      </p>

      <div className="registro-wrapper">

        <div className="registro-card">

          <h2 className="registro-titulo">
            📋 Registro de Usuario
          </h2>

          {/* FOTO */}

          <div className="foto-container">

            <label
              htmlFor="foto-upload"
              className="foto-label"
            >

              {fotoPreview ? (

                <img
                  src={fotoPreview}
                  alt="perfil"
                  className="foto-preview"
                />

              ) : (

                <div className="foto-placeholder">
                  🖼️
                </div>

              )}

            </label>

            <input
              id="foto-upload"
              type="file"
              accept="image/*"
              onChange={handleFoto}
              className="foto-input"
            />

            <p className="foto-texto">
              (Subir foto)
            </p>

          </div>

          {/* FORM */}

          <form
            className="registro-form"
            onSubmit={handleSubmit}
          >

            <label>Nombre</label>

            <input
              type="text"
              placeholder="Nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleonChange}
            />

            <label>Apellido</label>

            <input
              type="text"
              placeholder="Apellido"
              name="apellido"
              value={formData.apellido}
              onChange={handleonChange}
            />

            <label>DNI</label>

            <input
              type="number"
              placeholder="DNI"
              name="dni"
              value={formData.dni}
              onChange={handleonChange}
            />

            <label>Correo</label>

            <input
              type="email"
              placeholder="mail@ejemplo.com"
              name="correo"
              value={formData.correo}
              onChange={handleonChange}
            />

            <label>Contraseña</label>

            <input
              type="password"
              placeholder="****"
              name="contrasenia"
              value={formData.contrasenia}
              onChange={handleonChange}
            />

            <label>Fecha de nacimiento</label>

            <input
              type="date"
              name="fecha_de_nacimiento"
              value={formData.fecha_de_nacimiento}
              onChange={handleonChange}
              max={
                new Date()
                  .toISOString()
                  .split("T")[0]
              }
            />

            <label>Acerca de mí</label>

            <textarea
              placeholder="Escribí algo sobre vos..."
              rows="3"
              name="acercaDeMi"
              value={formData.acercaDeMi}
              onChange={handleonChange}
            />

            {/* CURSOS */}

            <label>Cursos que brindás</label>

            <div className="curso-input-container">

              <input
                type="text"
                value={nuevoCurso}
                onChange={(e) =>
                  setNuevoCurso(e.target.value)
                }
                placeholder="Ej: Inglés"
              />

              <button
                type="button"
                className="agregar-curso-btn"
                onClick={agregarCurso}
              >
                ➕
              </button>

            </div>

            {cursos.length > 0 && (

              <ul className="lista-cursos">

                {cursos.map((curso, index) => (

                  <li key={index}>
                    • {curso}
                  </li>

                ))}

              </ul>

            )}

            <button
              type="submit"
              className="registrarse-btn"
            >
              ✅ Registrarse
            </button>

          </form>

        </div>
      </div>
    </>
  );
};

export default RegistroUsuario;