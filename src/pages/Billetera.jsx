import "../stiles/Billetera.css";
import { useEffect, useState } from "react";

const Billetera = () => {
  const [saldo, setSaldo] = useState(0);
    useEffect(() => {
      const s = Number(localStorage.getItem("saldoHoras")) || 0;
      setSaldo(s);//guarda saldo en localStorage y lo convierte a number, actualiza el saldo.
      
      const handler = () => {
        const nuevo = Number(localStorage.getItem("saldoHoras")) || 0;
        setSaldo(nuevo);//handler se ejecuta cuando cambia algo en el localStorage. getItem"saldoHoras" busca el valor actualizado, lo convierte a numero, actualiza el estado.
      };
      
      window.addEventListener("storage", handler);//escucha el evento storage del navegador. 
      return () => window.removeEventListener("storage", handler);
    }, []);//Elimina el listener cuando el componente se desmonta.
    
 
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