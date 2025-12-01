import { useEffect, useState } from "react";
import "../stiles/MiPerfil.css";
import CardMiPerfil from "../componentes/cardMiperfil/CardMiPerfil";

const MiPerfil = () => { //estado inicial en nulo para el usuario
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    try { //traemos la info del usuario de la locastorage
      const data = localStorage.getItem("usuarioLogueado");

      if (!data) {
        setUsuario(null); //si no hay datos, se setea a nulo el usuario
        return;
      }

      const usuarioLogueado = JSON.parse(data); // guarda el usuario logueado en formato json
      setUsuario(usuarioLogueado); //actauliza el estado del usuario

      console.log("Usuario cargado:", usuarioLogueado); // si esta cargado
    } catch (error) {
      console.error("Error al leer localStorage:", error); // si hay error lo manda al catch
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
        <CardMiPerfil usuario={usuario} /> {/*carga el compponente CardMiPerfil que se lleva el usuario como prompt*/} 
      </div>
    </div>
  );
};

export default MiPerfil;
