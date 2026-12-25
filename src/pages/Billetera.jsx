import "../stiles/Billetera.css";
import { useEffect, useState, useCallback } from "react";

const API_URL = `${import.meta.env.VITE_API_URL}/billetera`;

const Billetera = () => {
  const [saldo, setSaldo] = useState(0);
  const [cargando, setCargando] = useState(true);

  const cargarSaldo = useCallback(async () => {
    try {
      setCargando(true);

      const raw = localStorage.getItem("usuarioLogueado");
      const token = localStorage.getItem("token");

      if (!raw) {
        setSaldo(0);
        return;
      }

      const usuario = JSON.parse(raw);

      if (!usuario?.id) {
        setSaldo(0);
        return;
      }

      const response = await fetch(`${API_URL}/usuario/${usuario.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          console.error("Token inválido o expirado");
        }
        setSaldo(0);
        return;
      }

      const data = await response.json();
      const valorSaldo = Number(data?.saldo);

      setSaldo(Number.isFinite(valorSaldo) ? valorSaldo : 0);
    } catch (error) {
      console.error("Error cargando saldo:", error);
      setSaldo(0);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargarSaldo();

    const actualizar = () => cargarSaldo();

    window.addEventListener("horas-actualizadas", actualizar);

    return () => {
      window.removeEventListener("horas-actualizadas", actualizar);
    };
  }, [cargarSaldo]);

  return (
    <div className="billetera-container">
      <div className="billetera-card">
        <div className="billetera-header">
          <span className="billetera-icon">⏰</span>
          <h2>Billetera de Horas</h2>
        </div>

        <div className="billetera-body">
          <p>Saldo disponible</p>

          <div className="billetera-saldo">
            <strong>{cargando ? "Cargando..." : `${saldo} h`}</strong>
          </div>

          <div className="billetera-info">
            <h4>¿Cómo funciona tu Billetera?</h4>
            <p>
              Ganás horas cada vez que enseñás (+hs) y las usás cuando aprendés
              (-hs). Podés tener un saldo de hasta <strong>-3 horas</strong>{" "}
              para empezar a aprender sin haber enseñado antes; al llegar a ese
              límite, solo tenés que compartir tus conocimientos para volver a
              sumar saldo.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Billetera;