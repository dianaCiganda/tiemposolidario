import "../stiles/Billetera.css";
import { useEffect, useState } from "react";

const API_URL =
  "http://localhost:3000/billetera";

const Billetera = () => {

  const [saldo, setSaldo] =
    useState(0);

  // =========================
  // USUARIO LOGUEADO
  // =========================

  const usuarioLogueado =
    JSON.parse(
      localStorage.getItem(
        "usuarioLogueado"
      )
    );

  // =========================
  // CARGAR SALDO
  // =========================

  useEffect(() => {

    const cargarSaldo =
      async () => {

        try {

          const response =
            await fetch(
              `${API_URL}/usuario/${usuarioLogueado.id}`
            );

          const data =
            await response.json();

          if (!response.ok) {
            throw new Error(
              "No se pudo cargar la billetera"
            );
          }

          setSaldo(data.saldo);

        } catch (error) {

          console.error(error);
        }
      };

    if (usuarioLogueado?.id) {
      cargarSaldo();
    }

  }, []);

  // =========================
  // RENDER
  // =========================

  return (

    <>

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
                {saldo} h
              </strong>

            </div>

          </div>

        </div>

      </div>

    </>
  );
};

export default Billetera;