import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../stiles/Registro.css";
import Swal from "sweetalert2";

const RegistroUsuario = () => {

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

    let edad = hoy.getFullYear() - nacimiento.getFullYear();

    const mes = hoy.getMonth() - nacimiento.getMonth();

    if (
      mes < 0 ||
      (mes === 0 && hoy.getDate() < nacimiento.getDate())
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

    try {
      // =========================
      // 1. CREAR USUARIO
      // =========================
      const resUsuario = await fetch(`${import.meta.env.VITE_API_URL}/usuarios`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: formData.nombre,
          apellido: formData.apellido,
          dni: formData.dni,
          correo: formData.correo,
          contrasenia: formData.contrasenia,
          fecha_de_nacimiento: formData.fecha_de_nacimiento,
          acercaDeMi: formData.acercaDeMi,
          foto,
        }),
      });

      if (!resUsuario.ok) {
        throw new Error("Error creando usuario");
      }

      const usuarioCreado = await resUsuario.json();

      // =========================
      // 2. LOGIN AUTOMÁTICO
      // =========================
      const resLogin = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          correo: formData.correo,
          contrasenia: formData.contrasenia,
        }),
      });

      const loginData = await resLogin.json();

      const token = loginData.access_token;

      localStorage.setItem("token", token);
      const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const user = await res.json();

      localStorage.setItem("usuarioLogueado", JSON.stringify(user));
      // =========================
      // 3. CREAR CURSOS (IMPORTANTE)
      // =========================
      if (cursos.length > 0) {
        const cursosFormateados = cursos.map((c) => ({
          nombre_curso: c,
        }));

        const resCursos = await fetch(
          `${import.meta.env.VITE_API_URL}/cursos/${usuarioCreado.id}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              cursos: cursosFormateados,
            }),
          }
        );

        if (!resCursos.ok) {
          throw new Error("Error creando cursos");
        }
      }

      Swal.fire({
        icon: "success",
        title: "Registro exitoso",
      });

      navigate("/miperfil");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message,
      });
    }
  };
  // UI
  // =========================

  return (
    <>
      <p className="texto-registro">
        Creá tu perfil para enseñar, aprender y conectar con otras personas.
      </p>

      <div className="registro-wrapper">

        <div className="registro-card">

          <h2 className="registro-titulo">
            📋 Registro de Usuario
          </h2>

          {/* FOTO */}
          <div className="foto-container">

            <label htmlFor="foto-upload" className="foto-label">

              {fotoPreview ? (
                <img src={fotoPreview} alt="perfil" className="foto-preview" />
              ) : (
                <div className="foto-placeholder">🖼️</div>
              )}

            </label>

            <input
              id="foto-upload"
              type="file"
              accept="image/*"
              onChange={handleFoto}
              className="foto-input"
            />

          </div>

          {/* FORM */}
          <form className="registro-form" onSubmit={handleSubmit}>

            <input name="nombre" placeholder="Nombre" value={formData.nombre} onChange={handleonChange} />
            <input name="apellido" placeholder="Apellido" value={formData.apellido} onChange={handleonChange} />
            <input name="dni" placeholder="DNI" value={formData.dni} onChange={handleonChange} />
            <input type="email" name="correo" placeholder="Correo" value={formData.correo} onChange={handleonChange} />
            <input type="password" name="contrasenia" placeholder="Contraseña" value={formData.contrasenia} onChange={handleonChange} />
            <input type="date" name="fecha_de_nacimiento" value={formData.fecha_de_nacimiento} onChange={handleonChange} />

            <textarea
              name="acercaDeMi"
              placeholder="Acerca de mí"
              value={formData.acercaDeMi}
              onChange={handleonChange}
            />

            {/* CURSOS */}
            <div className="curso-input-container">

              <input
                value={nuevoCurso}
                onChange={(e) => setNuevoCurso(e.target.value)}
                placeholder="Curso"
              />

              <button type="button" onClick={agregarCurso}>
                ➕
              </button>

            </div>

            <ul>
              {cursos.map((c, i) => (
                <li key={i}>• {c}</li>
              ))}
            </ul>

            <button type="submit" className="registrarse-btn">
              Registrarse
            </button>

          </form>

        </div>
      </div>
    </>
  );
};

export default RegistroUsuario;