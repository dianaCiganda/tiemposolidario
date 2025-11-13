import React from "react";
import "../stiles/PanelHoras.css";
import Footer from "../componentes/footer/Footer";
import Navbar from "../componentes/navbar/Navbar";


const PanelHoras = () => {
  return (
    <>
    <Navbar/>
  
    <div className="panel-horas-wrapper">
      <div className="panel-horas-card">
        <h2 className="panel-horas-titulo">
          ⏰ Registrar Horas
        </h2>

        <form className="panel-form">
          <label>Nombre del alumno</label>
          <input type="text" placeholder="Nombre" />

          <label>Apellido</label>
          <input type="text" placeholder="Apellido" />

          <label>DNI</label>
          <input type="text" placeholder="DNI" />

          <label>Cantidad de horas</label>
          <input type="number" placeholder="Ej: 3" />

          <label>Fecha</label>
          <input type="date" />

          <button type="submit" className="agregar-btn">
            ➕ Agregar horas
          </button>
        </form>
      </div>
    </div>
    <Footer/>      </>
  );
};

export default PanelHoras;
