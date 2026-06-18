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

    // =========================
    // VALIDACIONES COMPLETAS
    // =========================

    // 1. Validar campos requeridos
    const camposRequeridos = ['nombre', 'apellido', 'dni', 'correo', 'contrasenia', 'fecha_de_nacimiento'];
    const camposVacios = camposRequeridos.filter(campo => !formData[campo]);

    if (camposVacios.length > 0) {
      Swal.fire({
        icon: "warning",
        title: "Campos incompletos",
        text: `Por favor completa todos los campos: ${camposVacios.join(', ')}`,
      });
      return;
    }

    // 2. Validar formato de correo
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.correo)) {
      Swal.fire({
        icon: "warning",
        title: "Correo inválido",
        text: "Por favor ingresa un correo electrónico válido",
      });
      return;
    }

    // 3. Validar contraseña (mínimo 6 caracteres)
    if (formData.contrasenia.length < 6) {
      Swal.fire({
        icon: "warning",
        title: "Contraseña débil",
        text: "La contraseña debe tener al menos 6 caracteres",
      });
      return;
    }

    // 4. Validar fecha de nacimiento
    if (!formData.fecha_de_nacimiento) {
      Swal.fire({
        icon: "warning",
        title: "Fecha de nacimiento requerida",
        text: "Por favor ingresa tu fecha de nacimiento",
      });
      return;
    }

    // 5. Validar edad (mayor de 18)
    if (!esMayorDe18(formData.fecha_de_nacimiento)) {
      Swal.fire({
        icon: "warning",
        title: "Edad mínima",
        text: "Debes ser mayor de 18 años para registrarte",
      });
      return;
    }

    try {
      // ... resto del código
    } catch (error) {
      // ...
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