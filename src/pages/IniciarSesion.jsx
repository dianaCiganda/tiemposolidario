import React from "react";
import { useNavigate } from "react-router-dom";
import "../stiles/Inicio.css";
import Swal from "sweetalert2";

function InicioSesion({ setIsLoggedIn }) {
  const navigate = useNavigate();//hook para navegar entre secciones
  const handleLogin = (e) => {
    e.preventDefault();//evita que se refresque la pag al enviar
    const email = e.target.email.value;
    const contrasenia = e.target.contrasenia.value;
    //captura los valores de email y contraseña imput
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
   
    // Verifica contraseña >= 6 caracteres
    if (contrasenia.length < 6) {
      Swal.fire({
        icon: "warning",
        title: "Contraseña muy corta",
        text: "La contraseña debe tener al menos 6 caracteres.",
      });
      return;
    }
   
    // Busca usuario registrado
    const userFound = usuarios.find(
      (u) => u.email === email && u.contrasenia === contrasenia
    );
    // Si no coincide email o contraseña lanza cartel de error
    if (!userFound) {
      Swal.fire({
        icon: "error",
        title: "Datos incorrectos",
        text: "Correo o contraseña incorrectos.",
      });
      return;
    }
    //guarda el usuario logueado en localStorage 
    localStorage.setItem("usuarioLogueado", JSON.stringify(userFound));
    setIsLoggedIn(true);
    Swal.fire({
      icon: "success",
      title: "Bienvenido",
      text: "Inicio de sesión exitoso.",
      timer: 1500,
      showConfirmButton: false,
    });
    navigate("/miperfil");
  };
  return (
    <>
      <form className="form-login" onSubmit={handleLogin}> {/**el evento onSubmit envia el formulario */}
        <h2>Inicia sesión</h2>
        <input type="email" name="email" placeholder="Correo" />
        <input
          type="password"
          name="contrasenia"
          placeholder="Contraseña"
        />
        <button type="submit" className="boton-secundario">
          Iniciar sesión
        </button>
      </form>
    </>
  );
}
export default InicioSesion;