import "../stiles/Billetera.css";
import { useEffect, useState } from "react";

const Billetera = () => {
  const [saldo, setSaldo] = useState(0);

  useEffect(() => {
    const s = Number(localStorage.getItem("saldoHoras")) || 0;
    setSaldo(s);

    // Escucha actualizaciones
    const handler = () => {
      const nuevo = Number(localStorage.getItem("saldoHoras")) || 0;
      setSaldo(nuevo);
    };

    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  return (
    <>
      <div className="billetera-container">
        <div className="billetera-card">
          <div className="billetera-header">
            <span className="billetera-icon">⏰</span>
            <h2>Billetera de Horas</h2>
          </div>
          <div className="billetera-body">
            <p>Saldo disponible</p>
            <div className="billetera-saldo">
              <strong>{saldo} h</strong>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Billetera;