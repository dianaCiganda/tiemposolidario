import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../stiles/Registro.css";
import Swal from 'sweetalert2';

const RegistroUsuario = ({ setIsLoggedIn }) => {


  const navigate = useNavigate();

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
    fechaNacimiento: "", 
    acercaDeMi: "",
  });

  const handleonChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
//foto en base 64 para que se pueda guardar correctamente
  const handleFoto = (e) => {
    const archivo = e.target.files[0];
    if (!archivo) return;

    const reader = new FileReader();//explorador de archivos de windows
    reader.onloadend = () => {
      setFoto(reader.result);
      setFotoPreview(reader.result);
    };

    reader.readAsDataURL(archivo);
  };

  // agrega cursos
  const agregarCurso = () => {
    if (nuevoCurso !== "") {
      setCursos([...cursos, nuevoCurso]);
      setNuevoCurso("");
    }
  };

  // valida la edad
  const esMayorDe18 = (fechaNac) => {
    const hoy = new Date();
    const nacimiento = new Date(fechaNac);

    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
      edad--;
    }

    return edad >= 18;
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
    !formData.fechaNacimiento ||
    !foto ||
    cursos.length === 0
  ) {
    Swal.fire("Debe rellenar todos los campos");
    return;
    
  }
  if(formData.contrasenia){
   // Verifica al menos una mayúscula
      if (!/[A-Z]/.test(formData.contrasenia)) {
        Swal.fire({
          icon: "warning",
          title: "Contraseña inválida",
          text: "La contraseña debe contener al menos una letra mayúscula.",
        });
        return;
      }
}

  //mayor de 18
  if (!esMayorDe18(formData.fechaNacimiento)) {
    Swal.fire({
      icon: "error",
      title: "Acceso restringido",
      text: "Debés ser mayor de 18 años para registrarte.",
    });
    return;
  }

  // validar si el correo existe
  const usuariosGuardados = JSON.parse(localStorage.getItem("usuarios")) || [];
  const correoExistente = usuariosGuardados.find(u => u.email === formData.email);

  if (correoExistente) {
    Swal.fire({
      icon: "warning",
      title: "Correo ya registrado",
      text: "Este email ya tiene una cuenta. Iniciá sesión.",
    });
    return; // detiene el registro
  }

  // CREAR USUARIO NUEVO
  const usuarioCompleto = {
    id: Date.now(),
    ...formData,
    cursos,
    foto: foto,
  };

  // GUARDAR EN LISTA GENERAL
  usuariosGuardados.push(usuarioCompleto);
  localStorage.setItem("usuarios", JSON.stringify(usuariosGuardados));

  // GUARDAR USUARIO LOGUEADO
  localStorage.setItem("usuarioLogueado", JSON.stringify(usuarioCompleto));

  // ACTIVAR LOGIN
  setIsLoggedIn(true);
  localStorage.setItem("isLoggedIn", "true");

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

          {/* ⭐ FECHA DE NACIMIENTO (con límite hacia abajo) */}
<label>Fecha de nacimiento</label>
<input
  type="date"
  name="fechaNacimiento"
  value={formData.fechaNacimiento}
  onChange={handleonChange}
  max={new Date().toISOString().split("T")[0]}
/>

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
