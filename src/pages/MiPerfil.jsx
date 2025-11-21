import { useEffect, useState } from "react";
import "../stiles/MiPerfil.css";
import CardMiPerfil from "../componentes/cardMiperfil/CardMiPerfil";

const MiPerfil = () => {
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    try {
      const data = localStorage.getItem("usuarioLogueado");

      if (!data) {
        setUsuario(null);
        return;
      }

      const usuarioLogueado = JSON.parse(data);
      setUsuario(usuarioLogueado);

      console.log("Usuario cargado:", usuarioLogueado);
    } catch (error) {
      console.error("Error al leer localStorage:", error);
      setUsuario(null);
    }
  }, []);

  if (!usuario) {
    return <p className="perfil-cargando">Cargando perfil...</p>;
  }

  return (
    <div className="perfil-container">
      <h2 className="perfil-titulo">✨ Bienvenid@, {usuario.nombre}</h2>

      <p className="perfil-subtitulo">
        Aquí puedes revisar tu información personal, tus cursos y tu progreso.
      </p>

      <div className="perfil-card-contenedor">
        <CardMiPerfil usuario={usuario} />
      </div>
    </div>
  );
};

export default MiPerfil;
