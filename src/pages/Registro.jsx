import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../stiles/Registro.css";
import Swal from "sweetalert2";

const RegistroUsuario = () => {

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [mostrarPassword, setMostrarPassword] = useState(false);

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
  // VALIDAR EDAD (MEJORADA)
  // =========================

  const esMayorDe18 = (fechaNac) => {
    if (!fechaNac) return false;

    const hoy = new Date();
    const nacimiento = new Date(fechaNac);

    // Verificar que la fecha sea válida
    if (isNaN(nacimiento.getTime())) return false;

    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
      edad--;
    }

    return edad >= 18;
  };

  // =========================
  // SUBMIT (COMPLETO Y CORREGIDO)
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    // =========================
    // VALIDACIONES COMPLETAS
    // =========================

    // 1. Validar campos requeridos
    const camposRequeridos = ['nombre', 'apellido', 'dni', 'correo', 'contrasenia', 'fecha_de_nacimiento'];
    const camposVacios = camposRequeridos.filter(campo => !formData[campo] || formData[campo].trim() === '');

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

    setLoading(true);

    try {
      const API_URL = import.meta.env.VITE_API_URL;

      // Log para debug
      console.log('📤 Enviando registro con fecha:', formData.fecha_de_nacimiento);

      // =========================
      // 1. CREAR USUARIO
      // =========================
      const resUsuario = await fetch(`${API_URL}/usuarios`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          nombre: formData.nombre.trim(),
          apellido: formData.apellido.trim(),
          dni: formData.dni.trim(),
          correo: formData.correo.trim().toLowerCase(),
          contrasenia: formData.contrasenia,
          fecha_de_nacimiento: formData.fecha_de_nacimiento,
          acercaDeMi: formData.acercaDeMi?.trim() || "",
          foto: foto || null,
        }),
      });

      if (!resUsuario.ok) {
        const errorData = await resUsuario.json().catch(() => ({}));
        console.error('❌ Error response:', errorData);
        throw new Error(errorData.message || `Error ${resUsuario.status}: ${resUsuario.statusText}`);
      }

      const usuarioCreado = await resUsuario.json();
      console.log('✅ Usuario creado:', usuarioCreado);

      // =========================
      // 2. LOGIN AUTOMÁTICO
      // =========================
      const resLogin = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          correo: formData.correo.trim().toLowerCase(),
          contrasenia: formData.contrasenia,
        }),
      });

      if (!resLogin.ok) {
        throw new Error("Error al iniciar sesión automáticamente");
      }

      const loginData = await resLogin.json();
      const token = loginData.access_token;

      localStorage.setItem("token", token);

      // Obtener perfil del usuario
      const resProfile = await fetch(`${API_URL}/auth/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!resProfile.ok) {
        throw new Error("Error al obtener perfil");
      }

      const user = await resProfile.json();
      localStorage.setItem("usuarioLogueado", JSON.stringify(user));

      // =========================
      // 3. CREAR CURSOS (si hay)
      // =========================
      if (cursos.length > 0) {
        const cursosFormateados = cursos.map((c) => ({
          nombre_curso: c,
        }));

        const resCursos = await fetch(
          `${API_URL}/cursos/${usuarioCreado.id}`,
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
          console.error('⚠️ Error creando cursos:', await resCursos.text());
          // No lanzar error, solo mostrar advertencia
          Swal.fire({
            icon: "warning",
            title: "Cursos no guardados",
            text: "El usuario se creó pero los cursos no se guardaron correctamente",
          });
        }
      }

      // =========================
      // 4. ÉXITO
      // =========================
      Swal.fire({
        icon: "success",
        title: "¡Registro exitoso!",
        text: "Bienvenido a la comunidad",
        timer: 2000,
        showConfirmButton: false,
      });

      // Redirigir al perfil
      setTimeout(() => {
        navigate("/miperfil");
      }, 2000);

    } catch (error) {
      console.error('❌ Error en registro:', error);

      // Manejar errores específicos
      let mensaje = error.message || "Ocurrió un error inesperado";

      if (error.message?.includes('duplicate') || error.message?.includes('ya existe')) {
        mensaje = "El correo o DNI ya está registrado. Por favor, intenta con otros datos.";
      } else if (error.message?.includes('validation')) {
        mensaje = "Por favor, verifica que todos los datos sean correctos.";
      } else if (error.message?.includes('ER_NO_DEFAULT_FOR_FIELD')) {
        mensaje = "Error en el servidor. Por favor, intenta nuevamente.";
      }

      Swal.fire({
        icon: "error",
        title: "Error al registrarse",
        text: mensaje,
      });
    } finally {
      setLoading(false);
    }
  };

  // =========================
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

            <input
              name="nombre"
              placeholder="Nombre *"
              value={formData.nombre}
              onChange={handleonChange}
              required
            />
            <input
              name="apellido"
              placeholder="Apellido *"
              value={formData.apellido}
              onChange={handleonChange}
              required
            />
            <input
              name="dni"
              placeholder="DNI *"
              value={formData.dni}
              onChange={handleonChange}
              required
            />
            <input
              type="email"
              name="correo"
              placeholder="Correo *"
              value={formData.correo}
              onChange={handleonChange}
              required
            />
            {/* CONTRASEÑA - VERSIÓN MEJORADA */}
            <div className="campo-password-wrapper">
              <div className="contenedor-password">
                <input
                  type={mostrarPassword ? "text" : "password"}
                  name="contrasenia"
                  placeholder="Contraseña *"
                  value={formData.contrasenia}
                  onChange={handleonChange}
                  required
                />
                <button
                  type="button"
                  className="boton-ojo"
                  onClick={() => setMostrarPassword(!mostrarPassword)}
                >
                  {mostrarPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            {/* ✅ CAMPO DE FECHA DE NACIMIENTO - OBLIGATORIO */}
            <input
              type="date"
              name="fecha_de_nacimiento"
              value={formData.fecha_de_nacimiento}
              onChange={handleonChange}
              required
              className="fecha-input"
            />
            <small className="fecha-ayuda">📅 Debes ser mayor de 18 años para registrarte</small>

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
                placeholder="Cursos que enseñas "
              />

              <button type="button" onClick={agregarCurso}>
                ➕
              </button>

            </div>

            <ul>
              {cursos.map((c, i) => (
                <li key={i}>  {c}</li>
              ))}
            </ul>

            <button
              type="submit"
              className="registrarse-btn"
              disabled={loading}
            >
              {loading ? "Registrando..." : "Registrarse"}
            </button>

          </form>

        </div>
      </div>
    </>
  );
};

export default RegistroUsuario;