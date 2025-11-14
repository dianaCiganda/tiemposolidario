import React, { useState } from "react";
import "../stiles/Registro.css";
import Footer from "../componentes/footer/Footer";


const RegistroUsuario = () => {
  const [foto, setFoto] = useState(null);
  const [cursos, setCursos] = useState([]);
  const [nuevoCurso, setNuevoCurso] = useState("");
  const [fotoPreview, setFotoPreview] = useState(null);

  const handleFoto = (e) => {
    const archivo = e.target.files[0];
    if (archivo) {
      setFoto(archivo);
      setFotoPreview(URL.createObjectURL(archivo)); 
    }
  };

  const agregarCurso = () => {
    if (nuevoCurso !== "") {
      setCursos([...cursos, nuevoCurso]);
      setNuevoCurso("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validaciones del correo y contraseña acá
    window.location.href = "/miperfil";
  };

  return (
    <>
      <p className="texto-registro">
        Creá tu perfil para enseñar, aprender y conectar con otras personas.
        <br />
        ¡Registrate y empezá a intercambiar horas solidarias!
      </p>

      <div className="registro-wrapper">
        <div className="registro-card">
          <h2 className="registro-titulo">📋 Registro de Usuario</h2>

          <div className="foto-container">
            <label htmlFor="foto-upload" className="foto-label">
              {foto ? (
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

          <form className="registro-form" onSubmit={handleSubmit}>
            <label>Nombre</label>
            <input type="text" placeholder="Nombre" required />

            <label>Apellido</label>
            <input type="text" placeholder="Apellido" required />

            <label>DNI</label>
            <input type="text" placeholder="DNI" required />

            <label>Email</label>
            <input type="email" placeholder="mail@ejemplo.com" required />

            <label>Contraseña</label>
            <input type="password" placeholder="****" required />

            <label>Acerca de mí</label>
            <textarea placeholder="Escribí algo sobre vos..." rows="3" />

            <label>Cursos que brindás</label>
            <div className="curso-input-container">
              <input
                type="text"
                value={nuevoCurso}
                onChange={(e) => setNuevoCurso(e.target.value)}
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
                  <li key={index}>• {curso}</li>
                ))}
              </ul>
            )}

            <button type="submit" className="registrarse-btn">
              ✅ Registrarse
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default RegistroUsuario;
