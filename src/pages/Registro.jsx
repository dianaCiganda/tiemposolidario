import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../stiles/Registro.css";
import Swal from "sweetalert2";

const RegistroUsuario = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [mostrarContrasenia, setMostrarContrasenia] = useState(false);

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

  const handleonChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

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

  const agregarCurso = () => {
    const cursoLimpio = nuevoCurso.trim();
    if (cursoLimpio === "") return;

    if (cursos.length >= 10) {
      Swal.fire({
        icon: "warning",
        title: "Máximo 10 cursos",
        text: "Solo puedes agregar hasta 10 habilidades o cursos.",
      });
      return;
    }

    const yaExiste = cursos.some(
      (c) => c.toLowerCase() === cursoLimpio.toLowerCase()
    );
    if (yaExiste) {
      Swal.fire({
        icon: "info",
        title: "Curso duplicado",
        text: "Ese curso ya está en tu lista.",
      });
      return;
    }

    setCursos([...cursos, cursoLimpio]);
    setNuevoCurso("");
  };

  const eliminarCurso = (indice) => {
    setCursos(cursos.filter((_, i) => i !== indice));
  };

  const esMayorDe18 = (fechaNac) => {
    if (!fechaNac) return false;
    const hoy = new Date();
    const nacimiento = new Date(fechaNac);
    if (isNaN(nacimiento.getTime())) return false;

    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
      edad--;
    }
    return edad >= 18;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (loading) return;

    // 1. Validar cursos primero (mínimo 1, máximo 10)
    const cursosValidos = Array.isArray(cursos)
      ? cursos.map((c) => c.trim()).filter((c) => c !== "")
      : [];

    if (cursosValidos.length < 1) {
      Swal.fire({
        icon: "warning",
        title: "Falta al menos un curso",
        text:
          nuevoCurso.trim() !== ""
            ? `Presioná "+ Agregar" para incluir "${nuevoCurso.trim()}" antes de crear tu cuenta.`
            : "Debes agregar al menos 1 habilidad o curso que enseñes para registrarte.",
      });
      return;
    }

    if (cursosValidos.length > 10) {
      Swal.fire({
        icon: "warning",
        title: "Máximo 10 cursos",
        text: "No puedes ingresar más de 10 cursos.",
      });
      return;
    }

    const camposRequeridos = [
      "nombre",
      "apellido",
      "dni",
      "correo",
      "contrasenia",
      "fecha_de_nacimiento",
    ];
    const camposVacios = camposRequeridos.filter(
      (campo) => !formData[campo] || formData[campo].trim() === ""
    );

    if (camposVacios.length > 0) {
      Swal.fire({
        icon: "warning",
        title: "Campos incompletos",
        text: `Por favor completa todos los campos: ${camposVacios.join(", ")}`,
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.correo)) {
      Swal.fire({
        icon: "warning",
        title: "Correo inválido",
        text: "Por favor ingresa un correo electrónico válido",
      });
      return;
    }

    if (formData.contrasenia.length < 6) {
      Swal.fire({
        icon: "warning",
        title: "Contraseña débil",
        text: "La contraseña debe tener al menos 6 caracteres",
      });
      return;
    }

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

      const resUsuario = await fetch(`${API_URL}/usuarios`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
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
        throw new Error(
          errorData.message || `Error ${resUsuario.status}: ${resUsuario.statusText}`
        );
      }

      const usuarioCreado = await resUsuario.json();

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

      const cursosFormateados = cursosValidos.slice(0, 10).map((c) => ({
        nombre_curso: c,
      }));

      const resCursos = await fetch(`${API_URL}/cursos/${usuarioCreado.id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          cursos: cursosFormateados,
        }),
      });

      if (!resCursos.ok) {
        Swal.fire({
          icon: "warning",
          title: "Cursos no guardados",
          text: "El usuario se creó pero los cursos no se guardaron correctamente",
        });
      }

      Swal.fire({
        icon: "success",
        title: "¡Registro exitoso!",
        text: "Bienvenido a la comunidad",
        timer: 2000,
        showConfirmButton: false,
      });

      setTimeout(() => {
        navigate("/miperfil");
      }, 2000);
    } catch (error) {
      let mensaje = error.message || "Ocurrió un error inesperado";

      if (
        error.message?.includes("duplicate") ||
        error.message?.includes("ya existe")
      ) {
        mensaje =
          "El correo o DNI ya está registrado. Por favor, intenta con otros datos.";
      } else if (error.message?.includes("validation")) {
        mensaje = "Por favor, verifica que todos los datos sean correctos.";
      } else if (error.message?.includes("ER_NO_DEFAULT_FOR_FIELD")) {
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

  const limiteAlcanzado = cursos.length >= 10;

  return (
    <>
      <p className="texto-registro">
        Creá tu perfil para enseñar, aprender y conectar con otras personas.
      </p>

      <div className="registro-wrapper">
        <div className="registro-card">
          <h2 className="registro-titulo">Crear cuenta</h2>

          {/* FOTO */}
          <div className="foto-container">
            <label htmlFor="foto-upload" className="foto-label">
              {fotoPreview ? (
                <img src={fotoPreview} alt="perfil" className="foto-preview" />
              ) : (
                <div className="foto-placeholder">📷</div>
              )}
            </label>
            <span className="foto-hint">Tocá para subir tu foto de perfil</span>

            <input
              id="foto-upload"
              type="file"
              accept="image/*"
              onChange={handleFoto}
              className="foto-input"
            />
          </div>

          {/* FORM */}
          <form className="registro-form" onSubmit={handleSubmit} noValidate>
            <div className="registro-grid-2">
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
            </div>

            <div className="registro-grid-2">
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
                placeholder="Correo electrónico *"
                value={formData.correo}
                onChange={handleonChange}
                required
              />
            </div>

            {/* CONTRASEÑA */}
            <div className="contenedor-contrasenia">
              <input
                type={mostrarContrasenia ? "text" : "password"}
                name="contrasenia"
                placeholder="Contraseña (mínimo 6 caracteres) *"
                value={formData.contrasenia}
                onChange={handleonChange}
                required
              />
              <span
                className="boton-ojo-1"
                onClick={() => setMostrarContrasenia(!mostrarContrasenia)}
              >
                {mostrarContrasenia ? "🙈" : "👁️"}
              </span>
            </div>

            {/* FECHA DE NACIMIENTO */}
            <input
              type="date"
              name="fecha_de_nacimiento"
              value={formData.fecha_de_nacimiento}
              onChange={handleonChange}
              required
              className="fecha-input"
            />
            <small className="fecha-ayuda">
              📅 Debes ser mayor de 18 años para registrarte
            </small>

            <textarea
              name="acercaDeMi"
              placeholder="Contanos brevemente sobre vos y tus intereses..."
              value={formData.acercaDeMi}
              onChange={handleonChange}
            />

            {/* CURSOS */}
            <div className="curso-input-container">
              <input
                value={nuevoCurso}
                onChange={(e) => setNuevoCurso(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    agregarCurso();
                  }
                }}
                disabled={limiteAlcanzado}
                placeholder={
                  limiteAlcanzado
                    ? "Límite de 10 cursos alcanzado"
                    : "Habilidades o cursos que enseñás * (ej. Guitarra, Inglés)"
                }
              />

              <button
                type="button"
                onClick={agregarCurso}
                disabled={limiteAlcanzado || nuevoCurso.trim() === ""}
              >
                + Agregar
              </button>
            </div>

            <small className="fecha-ayuda">
              📚 Cursos agregados: {cursos.length}/10 (mínimo 1 obligatorio)
            </small>

            {cursos.length > 0 && (
              <ul className="cursos-chips">
                {cursos.map((c, i) => (
                  <li key={i} className="curso-chip">
                    <span>{c}</span>
                    <button
                      type="button"
                      className="curso-chip-remove"
                      onClick={() => eliminarCurso(i)}
                      aria-label={`Quitar ${c}`}
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <button
              type="submit"
              className="registrarse-btn"
              disabled={loading}
            >
              {loading ? "Registrando..." : "Crear mi cuenta"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default RegistroUsuario;