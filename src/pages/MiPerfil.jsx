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

        const data =
          localStorage.getItem(
            "usuarioLogueado"
          );

  
        const token =
          localStorage.getItem(
            "token"
          );

        console.log("LOCAL:", data);
        console.log("TOKEN:", token);

        if (!data) {

          setError(
            "No hay usuario logueado"
          );

          return;
        }

        if (!token) {

          setError(
            "No hay token de autenticación"
          );

          return;
        }

        const usuarioLocal =
          JSON.parse(data);

        console.log(
          "USUARIO LOCAL:",
          usuarioLocal
        );

        if (!usuarioLocal.id) {

          setError(
            "El usuario no tiene ID"
          );

          return;
        }

        const response =
          await fetch(
            `http://localhost:3000/usuarios/${usuarioLocal.id}`,
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        console.log(
          "STATUS:",
          response.status
        );

        if (!response.ok) {

          const errorText =
            await response.text();

          console.log(
            "ERROR BACK:",
            errorText
          );

          throw new Error(
            errorText
          );
        }

        const usuarioBackend =
          await response.json();

        console.log(
          "USUARIO BACK:",
          usuarioBackend
        );

        setUsuario(
          usuarioBackend
        );

      } catch (error) {

        console.error(error);

        setError(
          error.message
        );

      } finally {

        setLoading(false);
      }
    };

    cargarUsuario();

  }, []);

  if (loading) {

    return (
      <p className="perfil-cargando">
        Cargando perfil...
      </p>
    );
  }

  if (error) {

    return (
      <p className="perfil-cargando">
        Error: {error}
      </p>
    );
  }

  return (

    <div className="perfil-container">

      <h2 className="perfil-titulo">
        ✨ Bienvenid@, {usuario.nombre}
      </h2>

      <div className="perfil-card-contenedor">

        <CardMiPerfil usuario={usuario} />

      </div>

    </div>
  );
};

export default MiPerfil;