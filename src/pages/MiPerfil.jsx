import { useEffect, useState } from "react";
import "../stiles/MiPerfil.css";
import CardMiPerfil from "../componentes/cardMiperfil/CardMiPerfil";

const MiPerfil = () => {

  const [usuario, setUsuario] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    const cargarUsuario = async () => {

      try {

        // =========================
        // TOKEN
        // =========================
        const token = localStorage.getItem("token");

        console.log("TOKEN:", token);

        if (!token) {
          setError("No hay sesión activa");
          return;
        }

        // =========================
        // PETICIÓN AL BACKEND
        // =========================

        const response = await fetch(
          "http://localhost:3000/auth/profile",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        console.log("STATUS:", response.status);

        if (!response.ok) {
          const errorText = await response.text();
          console.log("ERROR BACK:", errorText);
          throw new Error(errorText);
        }

        const usuarioBackend = await response.json();

        console.log("USUARIO BACK:", usuarioBackend);

        setUsuario(usuarioBackend);

      } catch (error) {

        console.error(error);
        setError(error.message);

      } finally {
        setLoading(false);
      }
    };

    cargarUsuario();

  }, []);

  // =========================
  // LOADING
  // =========================
  if (loading) {
    return (
      <p className="perfil-cargando">
        Cargando perfil...
      </p>
    );
  }

  // =========================
  // ERROR
  // =========================
  if (error) {
    return (
      <p className="perfil-cargando">
        Error: {error}
      </p>
    );
  }

  // =========================
  // UI
  // =========================
  return (
    <div className="perfil-container">

      <h2 className="perfil-titulo">
        ✨ Bienvenid@, {usuario?.username || usuario?.nombre}
      </h2>

      <div className="perfil-card-contenedor">

        <CardMiPerfil usuario={usuario} />

      </div>

    </div>
  );
};

export default MiPerfil;