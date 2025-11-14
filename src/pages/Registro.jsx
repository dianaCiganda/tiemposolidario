import React, { useState } from "react";
import "../stiles/Registro.css";
import Footer from "../componentes/footer/Footer";
import Swal from 'sweetalert2'

const RegistroUsuario = () => {

  // ==========================
  //  ESTADOS PRINCIPALES
  // ==========================
  const [cursos, setCursos] = useState([]);      // Listado de cursos
  const [nuevoCurso, setNuevoCurso] = useState("");
  const [foto, setFoto] = useState("");          // Archivo real
  const [fotoPreview, setFotoPreview] = useState(null); // Previsualización

  // Datos del formulario
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    email: "",
    contrasenia: "",
    dni: "",
    acercaDeMI: "",        
  });

  // ==========================
  //  MANEJAR INPUTS
  // ==========================
  const handleonChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // ==========================
  //  CARGAR FOTO + PREVIEW
  // ==========================
  const handleFoto = (e) => {
    const archivo = e.target.files[0];
    if (archivo) {
      const previewURL = URL.createObjectURL(archivo);
      setFoto(archivo);
      setFotoPreview(previewURL);
    }
  };

  // ==========================
  //  AGREGAR CURSO AL LISTADO
  // ==========================
  const agregarCurso = () => {
    if (nuevoCurso !== "") {
      setCursos([...cursos, nuevoCurso]); 
      setNuevoCurso("");
    }
  };

  // ==========================
  //  GUARDAR EN LOCALSTORAGE
  // ==========================
  const guardarEnLocalStorage = (usuario) => {
    const usuariosGuardados = JSON.parse(localStorage.getItem("usuarios")) || [];

    usuariosGuardados.push(usuario);

    localStorage.setItem("usuarios", JSON.stringify(usuariosGuardados));
  };

  // ==========================
  //  SUBMIT DEL FORMULARIO
  // ==========================
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.nombre || !formData.email || !formData.contrasenia || !formData.dni || !formData.acercaDeMI || !foto || cursos.length === 0) {
      Swal.fire("Debe rellenar todos los campos");
      return;
    }

    const usuarioCompleto = {
      id: Date.now(),                // ID automático
      ...formData,
      cursos,
      foto: fotoPreview,            // Se guarda URL de preview
    };

    guardarEnLocalStorage(usuarioCompleto);

    window.location.href = "/miperfil";
    
  };

  // ==========================
  //  RENDER DEL COMPONENTE
  // ==========================
  return (
    <>
      <p className="texto-registro">
        Creá tu perfil para enseñar, aprender y conectar con otras personas.<br />
        ¡Registrate y empezá a intercambiar horas solidarias!
      </p>

      <div className="registro-wrapper">
        <div className="registro-card">
          <h2 className="registro-titulo">📋 Registro de Usuario</h2>

          {/* ===================== */}
          {/*    FOTO DE PERFIL     */}
          {/* ===================== */}
          <div className="foto-container">
            <label htmlFor="foto-upload" className="foto-label">
              {fotoPreview ? (
                <img src={fotoPreview} alt="perfil" className="foto-preview" />
              ) : (
                <div className="foto-placeholder">🖼️</div>
              )}
            </label>
            <input id="foto-upload" type="file" accept="image/*" onChange={handleFoto} className="foto-input" />
            <p className="foto-texto">(Subir foto)</p>
          </div>

          {/* ===================== */}
          {/*   FORMULARIO CAMPOS   */}
          {/* ===================== */}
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
            <textarea placeholder="Escribí algo sobre vos..." rows="3" name="acercaDeMI" value={formData.acercaDeMI} onChange={handleonChange} />

            {/* ===================== */}
            {/*  AGREGAR CURSOS      */}
            {/* ===================== */}
            <label>Cursos que brindás</label>
            <div className="curso-input-container">
              <input type="text" value={nuevoCurso} onChange={(e) => setNuevoCurso(e.target.value)} placeholder="Ej: Inglés" />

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

      <Footer />
    </>
  );
};

export default RegistroUsuario;