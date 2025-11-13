import React from "react";
import "../stiles/Matcheo.css";
import july from "../assets/july.jpg";
import Footer from "../componentes/footer/Footer";
import Navbar from "../componentes/navbar/Navbar";



const Matcheo = () => {
  return (
    <>
      <Navbar />
<p className="titulo-explicativo">El conocimiento crece cuando se comparte 💜
<br />En Tiempo Solidario te invitamos a conectar desde el corazón: enseñar, aprender y acompañar.
<br />A través del trueque de horas y saberes, generamos vínculos auténticos y redes de apoyo mutuo.</p>
      <div className="matcheo-container">
        <div className="matcheo-card">
          <img
            src={july}
            alt="perfil"
            className="matcheo-foto"
          />
          <h2 className="matcheo-nombre">Nombre Apellido</h2>

          <div className="matcheo-descripcion">
            Soy muy sociable, me gusta aprender y la tecnología.
          </div>

          <div className="matcheo-cursos">
            <h3>Cursos que dicta:</h3>
            <div className="curso-chip">Programación</div>
            <div className="curso-chip">Paisajismo</div>
            <div className="curso-chip">Cocina vegetariana</div>
          </div>

          <div className="matcheo-botones">
            <button className="btn-contactar">Contactar</button>
            <button className="btn-descartar">Descartar</button>
          </div>
        </div>
      </div>
      <Footer/>
    </>
  );
};

export default Matcheo;
