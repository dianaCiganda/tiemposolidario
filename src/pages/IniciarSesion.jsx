import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "../stiles/Inicio.css";

function InicioSesion({ setIsLoggedIn }) {
  const navigate = useNavigate();
  const [mostrarContrasenia, setMostrarContrasenia] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    const correo = e.target.correo.value;
    const contrasenia = e.target.contrasenia.value;

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ correo, contrasenia }),
        }
      );

      console.log("STATUS:", response.status);

      // 🔴 SI EL BACKEND RESPONDE CON ERROR (Ej: 401, 404, 500)
      if (!response.ok) {
        let mensajeError = "Error en el login";
        try {
          // Intentamos leer el JSON de error del backend
          const errorData = await response.json();
          mensajeError = errorData.message || mensajeError;
        } catch {
          // Si no era un JSON, leemos como texto plano
          const errorText = await response.text();
          mensajeError = errorText || mensajeError;
        }
        throw new Error(mensajeError);
      }

      // 🟢 SI TODO SALIÓ BIEN
      const data = await response.json();
      console.log("DATA:", data);

      // Cambiado para soportar tanto 'access_token' como 'token' por si acaso
      const token = data?.access_token || data?.token;

      if (!token) {
        throw new Error("El backend no devolvió el token de acceso");
      }

      // Guardar datos en el almacenamiento local
      localStorage.setItem("token", token);
      localStorage.setItem("usuarioLogueado", JSON.stringify(data.usuario || data));

      setIsLoggedIn(true);

      Swal.fire({
        icon: "success",
        title: "Bienvenido",
        timer: 1500,
        showConfirmButton: false,
      });

      navigate("/miperfil");

    } catch (error) {
      console.error("Login Error:", error);

      Swal.fire({
        icon: "error",
        title: "No se pudo iniciar sesión",
        text: error.message === "Unauthorized" ? "Correo o contraseña incorrectos" : error.message,
      });
    }
  };

  return (
    <form className="form-login" onSubmit={handleLogin}>
      <h2 className="titulo-form">Inicia sesión</h2>

      <input
        type="email"
        name="correo"
        placeholder="Correo"
        required
      />

      <div className="contenedor-password">
        <input
          type={mostrarContrasenia ? "text" : "password"}
          name="contrasenia"
          placeholder="Contraseña"
          required
        />

        <button
          type="button"
          className="boton-ojo"
          onClick={() => setMostrarContrasenia(!mostrarContrasenia)}
        >
          {mostrarContrasenia ? "🙈" : "👁️"}
        </button>
      </div>

      <button type="submit" className="boton-secundario">
        Ingresar
      </button>
    </form>
  );
}

export default InicioSesion;