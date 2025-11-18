import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../stiles/Registro.css";
import Swal from 'sweetalert2';

const RegistroUsuario = () => {

  const navigate = useNavigate();

  // ESTADOS PRINCIPALES
  const [cursos, setCursos] = useState([]);
  const [nuevoCurso, setNuevoCurso] = useState("");
  const [foto, setFoto] = useState("");
  const [fotoPreview, setFotoPreview] = useState(null);

  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    email: "",
    contrasenia: "",
    dni: "",
    acercaDeMi: "",   // ✔ corregido
  });

  // MANEJAR INPUTS
  const handleonChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // FOTO EN BASE64
  const handleFoto = (e) => {
    const archivo = e.target.files[0];
    if (!archivo) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFoto(reader.result);        // base64 guardado real
      setFotoPreview(reader.result); // preview
    };

    reader.readAsDataURL(archivo);
  };

  // AGREGAR CURSO
  const agregarCurso = () => {
    if (nuevoCurso !== "") {
      setCursos([...cursos, nuevoCurso]);
      setNuevoCurso("");
    }
  };

  // GUARDAR USERS EN LOCAL STORAGE
  const guardarEnLocalStorage = (usuario) => {
    const usuariosGuardados = JSON.parse(localStorage.getItem("usuarios")) || [];
    usuariosGuardados.push(usuario);
    localStorage.setItem("usuarios", JSON.stringify(usuariosGuardados));
  };

  // SUBMIT
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.nombre ||
      !formData.email ||
      !formData.contrasenia ||
      !formData.dni ||
      !formData.acercaDeMi ||
      !foto ||
      cursos.length === 0
    ) {
      Swal.fire("Debe rellenar todos los campos");
      return;
    }

    const usuarioCompleto = {
      id: Date.now(),
      ...formData,
      cursos,
      foto: foto, // ✔ BASE64 REAL
    };

    guardarEnLocalStorage(usuarioCompleto);

    // Guardar logueado
    localStorage.setItem("usuarioLogueado", JSON.stringify(usuarioCompleto));

    navigate("/miperfil");
  };

  return (
    <>
      <p className="texto-registro">
        Creá tu perfil para enseñar, aprender y conectar con otras personas.<br />
        ¡Registrate y empezá a intercambiar horas solidarias!
      </p>

      <div className="registro-wrapper">
        <div className="registro-card">
          <h2 className="registro-titulo">📋 Registro de Usuario</h2>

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
            <p className="foto-texto">(Subir foto)</p>
          </div>

          {/* FORMULARIO */}
          <form className="registro-form" onSubmit={handleSubmit}>
            <label>Nombre</label>
            <input type="text" placeholder="Nombre" name="nombre" value={formData.nombre} onChange={handleonChange} />

            <label>Apellido</label>
            <input type="text" placeholder="Apellido" name="apellido" value={formData.apellido} onChange={handleonChange} />

            <label>DNI</label>
            <input type="text" placeholder="DNI" name="dni" value={formData.dni} onChange={handleonChange} />

            <label>Email</label>
            <input type="email" placeholder="mail@ejemplo.com" name="email" value={formData.email} onChange={handleonChange} />

            <label>Contraseña</label>
            <input type="password" placeholder="****" name="contrasenia" value={formData.contrasenia} onChange={handleonChange} />

            <label>Acerca de mí</label>
            <textarea
              placeholder="Escribí algo sobre vos..."
              rows="3"
              name="acercaDeMi"
              value={formData.acercaDeMi}
              onChange={handleonChange}
            />

            <label>Cursos que brindás</label>
            <div className="curso-input-container">
              <input
                type="text"
                value={nuevoCurso}
                onChange={(e) => setNuevoCurso(e.target.value)}
                placeholder="Ej: Inglés"
              />
              <button type="button" className="agregar-curso-btn" onClick={agregarCurso}>➕</button>
            </div>

            {cursos.length > 0 && (
              <ul className="lista-cursos">
                {cursos.map((curso, index) => (
                  <li key={index}>• {curso}</li>
                ))}
              </ul>
            )}

            <button type="submit" className="registrarse-btn">✅ Registrarse</button>
          </form>
        </div>
      </div>
    </>
  );
};

export default RegistroUsuario;
