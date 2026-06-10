import { useState } from "react";
import "./Carrusel.css";

import carrusel1 from "../../assets/carrusel1.jpg";
import carrusel2 from "../../assets/carrusel2.jpg";
import carrusel3 from "../../assets/carrusel3.jpg";
import carrusel4 from "../../assets/carrusel4.jpg";

function Carrusel() {
  const imagenes = [
    carrusel1,
    carrusel2,
    carrusel3,
    carrusel4,
    carrusel5,
    carrusel6,
  ];

  const [indiceActual, setIndiceActual] =
    useState(0);

  const siguiente = () => {
    setIndiceActual((prev) =>
      prev === imagenes.length - 1
        ? 0
        : prev + 1
    );
  };

  const anterior = () => {
    setIndiceActual((prev) =>
      prev === 0
        ? imagenes.length - 1
        : prev - 1
    );
  };

  return (
    <div className="carrusel">
      <button
        className="carrusel-boton carrusel-boton-izquierdo"
        onClick={anterior}
      >
        ❮
      </button>

      <img
        src={imagenes[indiceActual]}
        alt={`Slide ${
          indiceActual + 1
        }`}
        className="carrusel-imagen"
      />

      <button
        className="carrusel-boton carrusel-boton-derecho"
        onClick={siguiente}
      >
        ❯
      </button>

      <div className="carrusel-indicadores">
        {imagenes.map(
          (_, index) => (
            <button
              key={index}
              className={
                index === indiceActual
                  ? "indicador activo"
                  : "indicador"
              }
              onClick={() =>
                setIndiceActual(index)
              }
            />
          )
        )}
      </div>
    </div>
  );
}

export default Carrusel;