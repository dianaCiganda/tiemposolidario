import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import "../chat/Chat.css";

let audioCtxGlobal = null;

const obtenerAudioCtx = () => {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioCtxGlobal) {
    audioCtxGlobal = new AudioCtx();
  }
  if (audioCtxGlobal.state === "suspended") {
    audioCtxGlobal.resume().catch(() => {});
  }
  return audioCtxGlobal;
};

const reproducirSonidoMensaje = async () => {
  try {
    const ctx = obtenerAudioCtx();
    if (!ctx) return;

    if (ctx.state === "suspended") {
      await ctx.resume();
    }

    const ahora = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(587.33, ahora); // Re5
    osc.frequency.setValueAtTime(880, ahora + 0.09); // La5

    gain.gain.setValueAtTime(0.15, ahora);
    gain.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.3);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ahora);
    osc.stop(ahora + 0.3);
  } catch (e) {
    console.warn("Audio bloqueado por el navegador:", e);
  }
};

const ChatModal = ({ usuario, cerrar }) => {
  const usuarioLogueado = JSON.parse(
    localStorage.getItem("usuarioLogueado") || "{}"
  );
  const token = localStorage.getItem("token");

  const [texto, setTexto] = useState("");
  const [mensajes, setMensajes] = useState([]);
  const [enviando, setEnviando] = useState(false);
  const ref = useRef(null);
  const ultimoMensajeIdRef = useRef(null);
  const cargaInicialRef = useRef(true);

  const bajarScroll = () => {
    setTimeout(() => {
      if (ref.current) {
        ref.current.scrollTop = ref.current.scrollHeight;
      }
    }, 50);
  };

  // Desbloquea el audio en cualquier clic o tecla dentro de la ventana
  useEffect(() => {
    const desbloquear = () => obtenerAudioCtx();
    window.addEventListener("pointerdown", desbloquear);
    window.addEventListener("keydown", desbloquear);
    return () => {
      window.removeEventListener("pointerdown", desbloquear);
      window.removeEventListener("keydown", desbloquear);
    };
  }, []);

  const cargar = useCallback(async () => {
    if (!usuario?.id || !usuarioLogueado?.id) return;

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/mensajes/${usuarioLogueado.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) {
        throw new Error(await res.text());
      }

      const data = await res.json();

      const filtrados = data.filter(
        (m) =>
          (Number(m.emisor?.id) === Number(usuarioLogueado.id) &&
            Number(m.receptor?.id) === Number(usuario.id)) ||
          (Number(m.emisor?.id) === Number(usuario.id) &&
            Number(m.receptor?.id) === Number(usuarioLogueado.id))
      );

      const ordenados = filtrados.sort(
        (a, b) => new Date(a.fecha) - new Date(b.fecha)
      );

      setMensajes(ordenados);

      const ultimo = ordenados[ordenados.length - 1];
      const ultimoId = ultimo ? ultimo.id ?? `${ultimo.fecha}-${ultimo.mensaje}` : null;

      if (ultimoId && ultimoId !== ultimoMensajeIdRef.current) {
        bajarScroll();

        if (
          !cargaInicialRef.current &&
          Number(ultimo.emisor?.id) !== Number(usuarioLogueado.id)
        ) {
          reproducirSonidoMensaje();
        }

        ultimoMensajeIdRef.current = ultimoId;
      }

      cargaInicialRef.current = false;
    } catch (err) {
      console.error("Error cargando mensajes:", err);
    }
  }, [usuario?.id, usuarioLogueado?.id, token]);

  useEffect(() => {
    if (!usuario?.id) return;

    ultimoMensajeIdRef.current = null;
    cargaInicialRef.current = true;
    obtenerAudioCtx();
    cargar();

    const intervalo = setInterval(() => {
      cargar();
    }, 3000);

    return () => clearInterval(intervalo);
  }, [usuario?.id, cargar]);

  const enviar = async () => {
    const contenido = texto.trim();
    if (!contenido || enviando) return;

    obtenerAudioCtx();
    setEnviando(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/mensajes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          emisorId: usuarioLogueado.id,
          receptorId: usuario.id,
          mensaje: contenido,
        }),
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      setTexto("");
      await cargar();
      bajarScroll();
    } catch (error) {
      console.error("Error enviando mensaje:", error);
    } finally {
      setEnviando(false);
    }
  };

  if (!usuario) return null;

  return createPortal(
    <div
      className="chat-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) cerrar();
      }}
    >
      <div className="chat-box">
        <div className="chat-header">
          <div className="chat-user-info">
            <img
              src={
                usuario.foto?.trim()
                  ? usuario.foto
                  : "https://i.imgur.com/Xrl7lYV.png"
              }
              className="chat-user-img"
              alt={usuario.nombre}
            />
            <span>
              {usuario.nombre} {usuario.apellido || ""}
            </span>
          </div>

          <button
            type="button"
            className="chat-close"
            onClick={cerrar}
            aria-label="Cerrar chat"
          >
            ×
          </button>
        </div>

        <div className="chat-body" ref={ref}>
          {mensajes.length === 0 ? (
            <p className="chat-vacio">
              Todavía no hay mensajes. ¡Iniciá la conversación!
            </p>
          ) : (
            mensajes.map((m, i) => (
              <div
                key={m.id || i}
                className={`chat-msg ${
                  Number(m.emisor?.id) === Number(usuarioLogueado.id)
                    ? "yo"
                    : "otro"
                }`}
              >
                {m.mensaje}
              </div>
            ))
          )}
        </div>

        <div className="chat-input-area">
          <input
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                enviar();
              }
            }}
            placeholder="Escribí un mensaje..."
          />

          <button type="button" onClick={enviar} disabled={enviando}>
            {enviando ? "..." : "Enviar"}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ChatModal;