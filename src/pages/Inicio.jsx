import React from "react";
import { useNavigate, Link } from "react-router-dom";
import logo from "../assets/logo.png";
import manos from "../assets/manosUnidas.jpg";
import "../stiles/Inicio.css";
import Footer from "../componentes/footer/Footer";

function Inicio() {
  const navigate = useNavigate();

  // 🔹 Manejador del formulario de inicio de sesión
  const handleLogin = (e) => {
    e.preventDefault();

    // Aquí podrías agregar validaciones o autenticación real si luego la implementas
    // Por ahora redirige directamente a "Mi Perfil"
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

          <p>
            Este espacio nace para honrar ese valor profundo, donde lo más importante no es
            lo material, sino la capacidad de acompañarnos, escucharnos y construir juntos.
          </p>

          <p>
            Aquí, cada gesto, palabra y minuto dedicados se transforman en puentes que
            conectan corazones. Sabemos que cuando alguien ofrece lo que sabe, lo que
            puede o simplemente su presencia, está sembrando semillas de bienestar y
            transformación.
          </p>

          <p>
            Damos la bienvenida a esta comunidad donde el intercambio nace desde el amor,
            el respeto y la conciencia. Donde damos porque sentimos, y recibimos porque
            también lo merecemos.
          </p>

          <p className="firma">
            Gracias por elegir ser parte.<br />
            Gracias por compartir tu tiempo solidario.
          </p>

          <img src={manos} alt="Unión de manos" className="imagen" />

          {/* 🔹 Sección de registro */}
          <div className="container-registro">
            <h2>¿Sos Nuevo?</h2>
            <Link to="/registro">
              <button className="boton">Registrate</button>
            </Link>
          </div>

          {/* 🔹 Formulario de inicio de sesión */}
          <form className="form-login" onSubmit={handleLogin}>
            <h2>Inicia sesión</h2>
            <input type="email" placeholder="Correo" required />
            <input type="password" placeholder="Contraseña" required />
            <button type="submit" className="boton-secundario">
              Iniciar sesión
            </button>
          </form>
        </div>
      </section>
      <Footer/>
    </>
  );
}

export default Inicio;
