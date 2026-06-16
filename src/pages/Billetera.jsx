import "../stiles/Billetera.css";
import { useEffect, useState } from "react";

const API_URL = `${import.meta.env.VITE_API_URL}/billetera`;

const Billetera = () => {

  const [saldo, setSaldo] =
    useState(null);

  const cargarSaldo =
    async () => {

      try {

        const raw =
          localStorage.getItem(
            "usuarioLogueado"
          );

        const token =
          localStorage.getItem(
            "token"
          );

        if (!raw) return;

        const usuario =
          JSON.parse(raw);

        if (!usuario?.id) return;

        const response =
          await fetch(
            `${API_URL}/usuario/${usuario.id}`,
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
                "Content-Type":
                  "application/json",
              },
            }
          );

        if (!response.ok) {

          if (
            response.status === 401
          ) {

            console.error(
              "Token inválido o expirado"
            );
          }

          return;
        }

        const data =
          await response.json();

        setSaldo(
          Number(data?.saldo)
        );

      } catch (error) {

        console.error(error);
      }
    };

  useEffect(() => {

    cargarSaldo();

    const actualizar =
      () => cargarSaldo();

    window.addEventListener(
      "horas-actualizadas",
      actualizar
    );

    return () =>

      window.removeEventListener(
        "horas-actualizadas",
        actualizar
      );

  }, []);

  return (

    <div className="billetera-container">

      <div className="billetera-card">

        <div className="billetera-header">

          <span className="billetera-icon">
            ⏰
          </span>

          <h2>
            Billetera de Horas
          </h2>

        </div>

        <div className="billetera-body">

          <p>
            Saldo disponible
          </p>

          <div className="billetera-saldo">

            <strong>

              {saldo !== null
                ? `${saldo} h`
                : "Cargando..."}

            </strong>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Billetera;