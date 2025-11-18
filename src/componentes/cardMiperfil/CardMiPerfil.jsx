import React from "react";
import "../../stiles/MiPerfil.css";

const CardMiPerfil = ({ usuario }) => {
  if (!usuario) return null;

  return (
    <div className="card-perfil">
      <div className="card-info">

        {/* FOTO */}
        {usuario.foto && (
          <img
            src={usuario.foto}
            alt="Foto de perfil"
            className="card-foto"
          />
        )}

        {/* DATOS */}
        <h3>{usuario.nombre} {usuario.apellido}</h3>
        <p><strong>Email:</strong> {usuario.email}</p>
        <p><strong>DNI:</strong> {usuario.dni}</p>

        {/* ACERCA DE MI */}
        <p><strong>Acerca de mí:</strong> {usuario.acercaDeMi}</p>

        {/* CURSOS */}
        <h4>Cursos que brindás:</h4>
        <ul>
          {usuario.cursos?.map((curso, i) => (
            <li key={i}>• {curso}</li>
          ))}
        </ul>

      </div>
    </div>
  );
};

export default CardMiPerfil;
