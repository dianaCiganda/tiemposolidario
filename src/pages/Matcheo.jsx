import { useEffect, useState, useMemo, useCallback } from "react";
import ChatModal from "../componentes/chat/Chat";
import "../stiles/Matcheo.css";

const Matcheo = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [indice, setIndice] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [chatActivo, setChatActivo] = useState(null);

  const token = localStorage.getItem("token");
  const usuarioLogueado = JSON.parse(
    localStorage.getItem("usuarioLogueado") || "{}"
  );
  const usuarioLogueadoId = usuarioLogueado?.id;

  const usuarioActual = useMemo(
    () => usuarios[indice] || null,
    [usuarios, indice]
  );

  // =========================
  // FUNCIÓN PARA CARGAR USUARIOS
  // =========================
  const cargarUsuarios = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/usuarios`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) {
        throw new Error("No se pudieron obtener los usuarios");
      }

      const data = await res.json();

      const filtrados = data.filter(
        (u) => Number(u.id) !== Number(usuarioLogueadoId)
      );

      setUsuarios(filtrados);
      // Mantener el índice actual o resetearlo
      setIndice((prev) => (prev >= filtrados.length ? 0 : prev));
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token, usuarioLogueadoId]);

  // =========================
  // CARGAR USUARIOS AL INICIO
  // =========================
  useEffect(() => {
    cargarUsuarios();
  }, [cargarUsuarios]);

  const descartar = () => {
    if (usuarios.length === 0) return;
    setIndice((prev) => (prev + 1) % usuarios.length);
  };

  // Función para recargar manualmente
  const recargarUsuarios = () => {
    cargarUsuarios();
  };

  if (loading) {
    return <h2 className="sin-matches">Cargando...</h2>;
  }

  if (error) {
    return <h2 className="sin-matches">{error}</h2>;
  }

  if (!usuarioActual || usuarios.length === 0) {
    return (
      <div className="sin-matches">
        <h2>No hay más usuarios</h2>
        <button onClick={recargarUsuarios} className="btn-recargar">
          🔄 Buscar nuevos usuarios
        </button>
      </div>
    );
  }

  // =========================
  // PROMEDIO DESDE /usuarios
  // =========================
  const promedio = Number(usuarioActual.promedio ?? 0);
  const cantidad = Number(usuarioActual.cantidad_valoraciones ?? 0);

  return (
    <div className="matcheo-container">
      <div className="header-matcheo">
        <h2>Personas para conectar</h2>
        <button onClick={recargarUsuarios} className="btn-recargar-small">
          🔄 Actualizar
        </button>
      </div>

      <div key={usuarioActual.id} className="match-card">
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

        {/* ESTRELLAS */}
        <div className="valoracion-google">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              className={`star ${
                star <= Math.round(promedio) ? "filled" : ""
              }`}
            >
              ★
            </span>
          ))}
        </div>

        <p className="promedio-texto">
          ⭐ {promedio.toFixed(1)} / 5 ({cantidad} voto/s)
        </p>

        {usuarioActual.acercaDeMi &&
          usuarioActual.acercaDeMi.trim() !== "" && (
            <div className="match-acerca-de-mi">
              <h4>Sobre mí:</h4>
              <p className="descripcion-usuario">
                {usuarioActual.acercaDeMi}
              </p>
            </div>
          )}

        {usuarioActual.cursos?.length > 0 && (
          <div className="match-cursos">
            <h4>Cursos:</h4>
            <div className="cursos-lista">
              {usuarioActual.cursos.map((curso) => (
                <div key={curso.id} className="curso-item">
                  📌 {curso.nombre_curso}
                </div>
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