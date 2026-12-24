import { useEffect, useState } from "react";
import "../stiles/Carrusel.css";

import carrusel1 from "../assets/carrusel1.jpeg";
import carrusel2 from "../assets/carrusel2.jpeg";
import carrusel3 from "../assets/carrusel3.jpeg";
import carrusel4 from "../assets/carrusel4.jpeg";
import carrusel5 from "../assets/carrusel5.jpeg";
import carrusel6 from "../assets/carrusel6.jpeg";

function Carrusel() {
  const imagenes = [
    carrusel1,
    carrusel2,
    carrusel3,
    carrusel4,
    carrusel5,
    carrusel6,
  ];

  const [indiceActual, setIndiceActual] = useState(0);

  const siguiente = () => {
    setIndiceActual((prev) => (prev + 1) % imagenes.length);
  };

  const anterior = () => {
    setIndiceActual((prev) =>
      prev === 0 ? imagenes.length - 1 : prev - 1
    );
  };

  // Cambio automático
  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndiceActual((prev) => (prev + 1) % imagenes.length);
    }, 4000);

    return () => clearInterval(intervalo);
  }, [imagenes.length]);

  return (
    <div className="carrusel">
      <div className="carrusel-contador">
        {indiceActual + 1} / {imagenes.length}
      </div>

      <button
        type="button"
        className="carrusel-boton carrusel-boton-izquierdo"
        onClick={anterior}
        aria-label="Imagen anterior"
      >
        ❮
      </button>

      <div className="carrusel-imagen-container">
        <img
          key={indiceActual}
          src={imagenes[indiceActual]}
          alt={`Slide ${indiceActual + 1}`}
          className="carrusel-imagen"
        />
        <div className="carrusel-overlay-sutil" />
      </div>

      <button
        type="button"
        className="carrusel-boton carrusel-boton-derecho"
        onClick={siguiente}
        aria-label="Imagen siguiente"
      >
        ❯
      </button>

      <div className="carrusel-indicadores">
        {imagenes.map((_, index) => (
          <button
            type="button"
            key={index}
            className={
              index === indiceActual ? "indicador activo" : "indicador"
            }
            onClick={() => setIndiceActual(index)}
            aria-label={`Ir a la imagen ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default Carrusel;