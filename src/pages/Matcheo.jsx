import { useEffect, useState, useMemo } from "react";
import ChatModal from "../componentes/chat/Chat";
import "../stiles/Matcheo.css";

const Matcheo = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [indice, setIndice] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [chatActivo, setChatActivo] = useState(null);
  const [promedios, setPromedios] = useState({});

  const token = localStorage.getItem("token");

  const usuarioLogueado = JSON.parse(
    localStorage.getItem("usuarioLogueado") || "{}"
  );

  const usuarioLogueadoId = usuarioLogueado?.id;

  const usuarioActual = useMemo(
    () => usuarios[indice] || null,
    [usuarios, indice]
  );

  const usuarioId = usuarioActual ? Number(usuarioActual.id) : null;

  // =========================
  // CARGAR USUARIOS
  // =========================
  useEffect(() => {
    const cargar = async () => {
      try {
        setLoading(true);

        const res = await fetch(`${import.meta.env.VITE_API_URL}/usuarios`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();

        const filtrados = data.filter(
          (u) => Number(u.id) !== Number(usuarioLogueadoId)
        );

        setUsuarios(filtrados);
        setIndice(0);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    cargar();
  }, [token, usuarioLogueadoId]);

  // =========================
  // PROMEDIO
  // =========================
  // =========================
  // PROMEDIO - VERSIÓN CORREGIDA
  // =========================
  useEffect(() => {
    if (!usuarioId) return;

    const cargarPromedio = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/valoraciones/promedio/${usuarioId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        if (!res.ok) {
          throw new Error(`Error ${res.status}: ${res.statusText}`);
        }

        const data = await res.json();

        console.log('Datos del promedio:', data); // Para depuración

        setPromedios((prev) => ({
          ...prev,
          [usuarioId]: {
            promedio: data?.promedio ?? 0,
            cantidad: data?.cantidad ?? 0,
          },
        }));
      } catch (err) {
        console.error('Error cargando promedio:', err);
        setPromedios((prev) => ({
          ...prev,
          [usuarioId]: {
            promedio: 0,
            cantidad: 0
          },
        }));
      }
    };

    cargarPromedio();
  }, [usuarioId, token]); // Añadí token como dependencia

  const descartar = () => {
    setIndice((prev) =>
      usuarios.length === 0 ? 0 : (prev + 1) % usuarios.length
    );
  };

  if (loading) return <h2 className="sin-matches">Cargando...</h2>;
  if (error) return <h2 className="sin-matches">{error}</h2>;
  if (!usuarioActual) return <h2 className="sin-matches">No hay más usuarios</h2>;

  const promedio = promedios[usuarioId]?.promedio ?? 0;
  const cantidad = promedios[usuarioId]?.cantidad ?? 0;

  return (
    <div className="matcheo-container">
      <h2>Personas para conectar</h2>

      <div key={usuarioId} className="match-card">
        <img
          src={
            usuarioActual.foto?.trim()
              ? usuarioActual.foto
              : "https://i.imgur.com/Xrl7lYV.png"
          }
          className="match-foto"
          alt={usuarioActual.nombre}
        />

        <h3>
          {usuarioActual.nombre} {usuarioActual.apellido}
        </h3>

        {/* ⭐ ESTRELLAS */}
        <div className="valoracion-google">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              className={`star ${star <= Math.round(promedio) ? "filled" : ""
                }`}
            >
              ★
            </span>
          ))}
        </div>

        <p className="promedio-texto">
          ⭐ {Number(promedio).toFixed(1)} / 5 ({cantidad} voto/s)
        </p>

        {/* 🟢 NUEVA SECCIÓN: ACERCA DE MÍ (CORREGIDO) */}
        {usuarioActual.acercaDeMi && usuarioActual.acercaDeMi.trim() !== "" && (
          <div className="match-acerca-de-mi">
            <h4>Sobre mí:</h4>
            <p className="descripcion-usuario">{usuarioActual.acercaDeMi}</p>
          </div>
        )}

        {usuarioActual.cursos?.length > 0 && (
          <div className="match-cursos">
            <h4>Cursos:</h4>
            <div className="cursos-lista">
              {usuarioActual.cursos.map((c) => (
                <div key={c.id} className="curso-item">📌 {c.nombre_curso}</div>
              ))}
            </div>
          </div>
        )}

        <div className="match-buttons">
          <button className="btn-descartar" onClick={descartar}>
            Descartar
          </button>

          <button
            className="btn-contactar"
            onClick={() => setChatActivo(usuarioActual)}
          >
            Contactar
          </button>
        </div>
      </div>

      {chatActivo && (
        <ChatModal
          usuario={chatActivo}
          cerrar={() => setChatActivo(null)}
        />
      )}
    </div>
  );
};

export default Matcheo;