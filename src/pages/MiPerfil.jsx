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

      console.log("Usuario cargado:", usuarioLogueado); // 🟣 VERIFICAR FOTO
    } catch (error) {
      console.error("Error al leer localStorage:", error);
      setUsuario(null);
    }
  }, []);

  if (!usuario) {
    return <p className="perfil-cargando">Cargando perfil...</p>;
  }

  return (
    <>
      <h2 className="bienvenida">¡Bienvenida, {usuario.nombre}! 🌸</h2>

      <p className="bienvenida-texto">
        Nos alegra verte nuevamente. Aquí puedes revisar tus cursos y actualizarlos.
      </p>

   <div className="perfil-wrapper">
        <CardMiPerfil usuario={usuario} />
      </div>
    </>
  );
};

export default MiPerfil;
