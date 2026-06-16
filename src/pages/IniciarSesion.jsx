import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "../stiles/Inicio.css";

function InicioSesion({ setIsLoggedIn }) {

  const navigate = useNavigate();

  const [mostrarContrasenia, setMostrarContrasenia] =
    useState(false);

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

      // 🔥 LEER SOLO UNA VEZ
      const text = await response.text();
      console.log("RAW RESPONSE:", text);

      // 🔥 PARSE SEGURO
      let data = {};
      if (text) {
        try {
          data = JSON.parse(text);
        } catch (err) {
          throw new Error("El backend no devolvió JSON válido");
        }
      }

      const token = data.access_token;

      if (!token) {
        throw new Error("No llegó token del backend");
      }

      localStorage.setItem("token", token);
      localStorage.setItem(
        "usuarioLogueado",
        JSON.stringify(data.usuario)
      );

      setIsLoggedIn(true);

      Swal.fire({
        icon: "success",
        title: "Bienvenido",
        timer: 1500,
        showConfirmButton: false,
      });

      navigate("/miperfil");

    } catch (error) {
      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message || "Error en el login",
      });
    }
  };
  console.log("API:", import.meta.env.VITE_API_URL);
  return (

    <form
      className="form-login"
      onSubmit={handleLogin}
    >

      <h2 className="titulo-form">Inicia sesión</h2>

      <input
        type="email"
        name="correo"
        placeholder="Correo"
        required
      />

      <div className="contenedor-password">
        <input
          type={
            mostrarContrasenia
              ? "text"
              : "password"
          }
          name="contrasenia"
          placeholder="Contraseña"
          required
        />

        <button
          type="button"
          className="boton-ojo"
          onClick={() =>
            setMostrarContrasenia(
              !mostrarContrasenia
            )
          }
        >
          {mostrarContrasenia
            ? "🙈"
            : "👁️"}
        </button>
      </div>

      <button
        type="submit"
        className="boton-secundario"
      >
        Ingresar
      </button>

    </form>
  );
}

export default InicioSesion;