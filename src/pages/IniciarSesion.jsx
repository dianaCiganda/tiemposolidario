import React from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function InicioSesion({ setIsLoggedIn }) {

  const navigate = useNavigate();

  const handleLogin = async (e) => {

    e.preventDefault();

    const correo =
      e.target.correo.value;

    const contrasenia =
      e.target.contrasenia.value;

    try {

      const response =
        await fetch(
          "http://localhost:3000/auth/login",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              correo,
              contrasenia,
            }),
          }
        );

      if (!response.ok) {

        const errorText =
          await response.text();

        throw new Error(errorText);
      }

      const data =
        await response.json();

      console.log(
        "LOGIN RESPONSE:",
        data
      );

      const token =
        data.access_token;

      if (!token) {

        throw new Error(
          "No llegó token del backend"
        );
      }

      // Guardar token
      localStorage.setItem(
        "token",
        token
      );

      // Guardar usuario logueado
      localStorage.setItem(
        "usuarioLogueado",
        JSON.stringify(
          data.usuario
        )
      );

      console.log(
        "TOKEN GUARDADO:",
        localStorage.getItem(
          "token"
        )
      );

      console.log(
        "USUARIO GUARDADO:",
        JSON.parse(
          localStorage.getItem(
            "usuarioLogueado"
          )
        )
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
        text:
          error.message ||
          "Correo o contraseña incorrectos",
      });
    }
  };

  return (

    <form
      className="form-login"
      onSubmit={handleLogin}
    >

      <h2>Inicia sesión</h2>

      <input
        type="email"
        name="correo"
        placeholder="Correo"
        required
      />

      <input
        type="password"
        name="contrasenia"
        placeholder="Contraseña"
        required
      />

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