import React, {
  useState,
  useEffect,
} from "react";

import "../stiles/PanelHoras.css";

import Swal from "sweetalert2";

const PanelHoras = ({
  dniActual,
}) => {


  const [
    alumnoNombre,
    setAlumnoNombre,
  ] = useState("");

  const [
    alumnoApellido,
    setAlumnoApellido,
  ] = useState("");

  const [
    alumnoDni,
    setAlumnoDni,
  ] = useState("");

  const [
    horas,
    setHoras,
  ] = useState("");

  const [
    fecha,
    setFecha,
  ] = useState("");

  const [
    horasBrindadas,
    setHorasBrindadas,
  ] = useState([]);

  const [
    horasRecibidas,
    setHorasRecibidas,
  ] = useState([]);

  const [
    saldoBilletera,
    setSaldoBilletera,
  ] = useState(undefined);

  const usuario =
    JSON.parse(
      localStorage.getItem(
        "usuarioLogueado"
      )
    );

  const token =
    localStorage.getItem(
      "token"
    );

  const authHeaders = {
    Authorization:
      `Bearer ${token}`,
    "Content-Type":
      "application/json",
  };

  // =========================
  // HORAS
  // =========================

  const obtenerHoras =
    async () => {

      try {

        if (!usuario?.id) return;

        const response =
          await fetch(
            `http://localhost:3000/registro-horas/${usuario.id}`,
            {
              headers:
                authHeaders,
            }
          );

        if (!response.ok) {

          setHorasBrindadas([]);
          setHorasRecibidas([]);

          return;
        }

        const data =
          await response.json();

        setHorasBrindadas(
          data.brindadas || []
        );

        setHorasRecibidas(
          data.recibidas || []
        );

      } catch (error) {

        console.error(error);
      }
    };

  // =========================
  // BILLETERA
  // =========================

  const obtenerBilletera =
    async () => {

      try {

        if (!usuario?.id) return;

        const response =
          await fetch(
            `http://localhost:3000/billetera/usuario/${usuario.id}`,
            {
              headers:
                authHeaders,
            }
          );

        if (!response.ok) return;

        const data =
          await response.json();

        if (
          typeof data?.saldo ===
          "number"
        ) {

          setSaldoBilletera(
            data.saldo
          );
        }

      } catch (error) {

        console.error(error);
      }
    };

  // =========================
  // EFFECT
  // =========================

  useEffect(() => {

    obtenerHoras();
    obtenerBilletera();

    const actualizar =
      () => {

        obtenerHoras();
        obtenerBilletera();
      };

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

  // =========================
  // SUBMIT
  // =========================

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        const responseUsuario =
          await fetch(
            `http://localhost:3000/usuarios/dni/${alumnoDni}`,
            {
              headers:
                authHeaders,
            }
          );

        if (!responseUsuario.ok) {

          throw new Error(
            "Usuario no encontrado"
          );
        }

        const receptor =
          await responseUsuario.json();

        const response =
          await fetch(
            "http://localhost:3000/registro-horas",
            {
              method: "POST",

              headers:
                authHeaders,

              body: JSON.stringify({

                fecha,

                horas:
                  Number(horas),

                emisor_id:
                  Number(usuario.id),

                receptor_id:
                  Number(receptor.id),
              }),
            }
          );

        if (!response.ok) {

          const errorData =
            await response.json();

          throw new Error(
            errorData.message ||
            "Error al registrar horas"
          );
        }

        await obtenerHoras();
        await obtenerBilletera();

        window.dispatchEvent(
          new Event(
            "horas-actualizadas"
          )
        );

        Swal.fire({
          icon: "success",
          title:
            "Horas registradas",
        });

        setAlumnoNombre("");
        setAlumnoApellido("");
        setAlumnoDni("");
        setHoras("");
        setFecha("");

      } catch (error) {

        console.error(error);

        Swal.fire({
          icon: "error",
          title: "Error",
          text:
            error.message,
        });
      }
    };

  // =========================
  // RENDER
  // =========================

  return (
    <>

      <div className="saldo-horas-box">

        <h3>

          💳 Saldo real (billetera):{" "}

          {saldoBilletera ===
          undefined
            ? ""
            : `${saldoBilletera} hs`}

        </h3>

      </div>

      <div className="panel-horas-wrapper">

        <div className="panel-horas-card">

          <h2>

            ⏰ Registrar horas

          </h2>

          <form
            onSubmit={
              handleSubmit
            }
            className="panel-form"
          >

            <input
              placeholder="Nombre"
              value={
                alumnoNombre
              }
              onChange={(e) =>
                setAlumnoNombre(
                  e.target.value
                )
              }
            />

            <input
              placeholder="Apellido"
              value={
                alumnoApellido
              }
              onChange={(e) =>
                setAlumnoApellido(
                  e.target.value
                )
              }
            />

            <input
              placeholder="DNI"
              value={
                alumnoDni
              }
              onChange={(e) =>
                setAlumnoDni(
                  e.target.value
                )
              }
            />

            <input
              placeholder="Horas"
              type="number"
              value={
                horas
              }
              onChange={(e) =>
                setHoras(
                  e.target.value
                )
              }
            />

            <input
              type="date"
              value={
                fecha
              }
              onChange={(e) =>
                setFecha(
                  e.target.value
                )
              }
            />

            <button
              type="submit"
              className="agregar-btn"
            >

              ➕ Registrar horas

            </button>

          </form>

        </div>

      </div>

    </>
  );
};

export default PanelHoras;