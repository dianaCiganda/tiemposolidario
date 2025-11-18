import React from "react";
import { useNavigate, Link } from "react-router-dom";
import logo from "../assets/logo.png";
import manos from "../assets/manosUnidas.jpg";
import "../stiles/Inicio.css";

function Inicio({ setIsLoggedIn }) {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const contrasenia = e.target.contrasenia.value;

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const userFound = usuarios.find(
      (u) => u.email === email && u.contrasenia === contrasenia
    );

    if (!userFound) {
      alert("Correo o contraseña incorrectos");
      return;
    }

    // Guardar usuario logueado
    localStorage.setItem("usuarioLogueado", JSON.stringify(userFound));

    // 🔥 ACTIVAR SESIÓN
    setIsLoggedIn(true);

    navigate("/miperfil");
  };

  return (
    <>
      <section className="tiempo-solidario">
        <div className="contenido">
          <img src={logo} alt="Logo Tiempo Solidario" className="logo" />

          <p>
            En <strong>Tiempo Solidario</strong> creemos que cada persona guarda dentro de sí
            un tesoro único: <strong>su tiempo y su voluntad de compartir.</strong>
          </p>

          <img src={manos} alt="Unión de manos" className="imagen" />

          <div className="container-registro">
            <h2>¿Sos Nuevo?</h2>
            <Link to="/registro">
              <button className="boton">Registrate</button>
            </Link>
          </div>

          <form className="form-login" onSubmit={handleLogin}>
            <h2>Inicia sesión</h2>

            <input type="email" name="email" placeholder="Correo" required />
            <input type="password" name="contrasenia" placeholder="Contraseña" required />

            <button type="submit" className="boton-secundario">
              Iniciar sesión
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

export default Inicio;
