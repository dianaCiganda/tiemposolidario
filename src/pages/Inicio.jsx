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
  En <strong>Tiempo Solidario</strong> creemos que cada acto, por pequeño que parezca,
  tiene el poder de transformar vidas. Vivimos en un mundo donde el tiempo es uno
  de los regalos más valiosos, y cuando alguien decide compartirlo, nace una red
  de apoyo que crece, inspira y genera nuevas oportunidades.
  <br /><br />
  Aquí, cada persona es importante. Cada hora ofrecida, cada habilidad compartida,
  cada gesto de ayuda crea un impacto real. No se trata de dinero, se trata de
  <strong>conexión humana, empatía y colaboración</strong>.
  <br /><br />
  Tiempo Solidario es un espacio donde podés dar y recibir. Donde tus talentos se
  vuelven herramientas para acompañar a otros, y donde vos también podés encontrar
  el apoyo que necesitás. Creemos en una comunidad que se construye desde el
  respeto, la confianza y la voluntad de crecer juntos.
  <br /><br />
  Bienvenid@ a esta experiencia de intercambio humano donde cada minuto cuenta.
  <strong>Porque cuando compartimos tiempo, compartimos vida.</strong>
</p>


          <img src={manos} alt="Unión de manos" className="imagen" />
        </div>
      </section>
    </>
  );
}

export default Inicio;
