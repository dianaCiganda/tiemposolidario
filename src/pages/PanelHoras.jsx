import React, { useState, useEffect } from "react";
import "../stiles/PanelHoras.css";
import Swal from "sweetalert2";

const PanelHoras = ({ dniActual }) => {

  // =========================
  // VALIDAR DNI
  // =========================

  if (!dniActual) {
    return (
      <div className="error-dni">
        ⚠️ Error: No se recibió el DNI del usuario actual.
      </div>
    );
  }

  // =========================
  // STATES
  // =========================

  const [alumnoNombre, setAlumnoNombre] = useState("");
  const [alumnoApellido, setAlumnoApellido] = useState("");
  const [alumnoDni, setAlumnoDni] = useState("");

  const [horas, setHoras] = useState("");
  const [fecha, setFecha] = useState("");

  const [horasBrindadas, setHorasBrindadas] = useState([]);
  const [horasRecibidas, setHorasRecibidas] = useState([]);
  const [saldoHoras, setSaldoHoras] = useState(0);

  // =========================
  // TRAER HORAS BACKEND
  // =========================

  const obtenerHoras = async () => {

  try {

    const usuario = JSON.parse(
      localStorage.getItem("usuarioLogueado")
    );

    if (!usuario?.id) return;

    const response = await fetch(
      `http://localhost:3000/registro-horas/${usuario.id}`
    );

    // SI NO EXISTEN HORAS
    if (response.status === 404) {

      setHorasBrindadas([]);
      setHorasRecibidas([]);

      return;
    }

    if (!response.ok) {

      console.log(
        "Error backend:",
        response.status
      );

      setHorasBrindadas([]);
      setHorasRecibidas([]);

      return;
    }

    const data = await response.json();

    console.log(data);

    setHorasBrindadas(
      data.brindadas || []
    );

    setHorasRecibidas(
      data.recibidas || []
    );

  } catch (error) {

    console.error(error);

    // NO MOSTRAR SWAL
    // SOLO LIMPIAR

    setHorasBrindadas([]);
    setHorasRecibidas([]);
  }
};

  // =========================
  // CARGAR DATOS
  // =========================

  useEffect(() => {

    obtenerHoras();

  }, []);

  // =========================
  // CALCULAR SALDO
  // =========================

  useEffect(() => {

    const totalBrindadas =
      horasBrindadas.reduce(
        (acc, r) =>
          acc + Number(r.horas),
        0
      );

    const totalRecibidas =
      horasRecibidas.reduce(
        (acc, r) =>
          acc - Number(r.horas),
        0
      );

    let saldoFinal =
      totalBrindadas +
      totalRecibidas;

    if (saldoFinal < -3) {
      saldoFinal = -3;
    }

    setSaldoHoras(saldoFinal);

  }, [
    horasBrindadas,
    horasRecibidas,
  ]);

  // =========================
  // SUBMIT
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault();

    // =========================
    // VALIDACIONES
    // =========================

    if (
      !alumnoNombre ||
      !alumnoApellido ||
      !alumnoDni ||
      !horas ||
      !fecha
    ) {

      Swal.fire({
        icon: "warning",
        title: "Completa todos los campos",
      });

      return;
    }

    if (Number(horas) <= 0) {

      Swal.fire({
        icon: "error",
        title: "Horas inválidas",
        text:
          "Las horas deben ser mayores a 0",
      });

      return;
    }

    try {

      const usuario = JSON.parse(
        localStorage.getItem("usuarioLogueado")
      );

      // =========================
      // BUSCAR RECEPTOR POR DNI
      // =========================

      const responseUsuario =
        await fetch(
          `http://localhost:3000/usuarios/dni/${alumnoDni}`
        );

      if (!responseUsuario.ok) {

        throw new Error(
          "No existe un usuario con ese DNI"
        );
      }

      const receptor =
        await responseUsuario.json();

      // =========================
      // BODY DTO
      // =========================

      const bodyData = {

        fecha,

        horas: Number(horas),

        emisor_id: Number(
          usuario.id
        ),

        receptor_id: Number(
          receptor.id
        ),
      };

      console.log(bodyData);

      // =========================
      // ENVIAR
      // =========================

      const response = await fetch(
        "http://localhost:3000/registro-horas",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(
            bodyData
          ),
        }
      );

      if (!response.ok) {

        const errorData =
          await response.json();

        console.log(errorData);

        throw new Error(
          errorData.message ||
          "Error al registrar horas"
        );
      }

      // =========================
      // RECARGAR
      // =========================

      await obtenerHoras();

      // =========================
      // LIMPIAR
      // =========================

      setAlumnoNombre("");
      setAlumnoApellido("");
      setAlumnoDni("");
      setHoras("");
      setFecha("");

      Swal.fire({
        icon: "success",
        title:
          "Horas registradas correctamente",
      });

    } catch (error) {

      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message,
      });
    }
  };

  return (
    <>
      <div className="saldo-horas-box">
        <h3>
          💳 Saldo actual:
          {" "}
          {saldoHoras}
          {" "}
          hs
        </h3>
      </div>

      <div className="panel-horas-wrapper">

        <div className="panel-horas-card">

          <h2 className="panel-horas-titulo">
            ⏰ Registrar horas brindadas
          </h2>

          <form
            className="panel-form"
            onSubmit={handleSubmit}
          >

            <label>
              Nombre del alumno
            </label>

            <input
              value={alumnoNombre}
              onChange={(e) =>
                setAlumnoNombre(
                  e.target.value
                )
              }
            />

            <label>
              Apellido del alumno
            </label>

            <input
              value={alumnoApellido}
              onChange={(e) =>
                setAlumnoApellido(
                  e.target.value
                )
              }
            />

            <label>
              DNI del alumno
            </label>

            <input
              value={alumnoDni}
              onChange={(e) =>
                setAlumnoDni(
                  e.target.value
                )
              }
              type="number"
            />

            <label>Horas</label>

            <input
              value={horas}
              onChange={(e) =>
                setHoras(
                  e.target.value
                )
              }
              type="number"
            />

            <label>Fecha</label>

            <input
              value={fecha}
              onChange={(e) =>
                setFecha(
                  e.target.value
                )
              }
              type="date"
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