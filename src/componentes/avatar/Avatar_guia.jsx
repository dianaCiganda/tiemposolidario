import React, { useEffect, useState, useCallback, useRef } from "react";
import "../avatar/Avatar.css";

const AvatarGuiaSVG = ({ hablando }) => (
  <svg
    viewBox="0 0 120 120"
    className={`sofia-svg guia-svg ${hablando ? "hablando" : ""}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="guiaBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#97368c" />
        <stop offset="55%" stopColor="#7c3aed" />
        <stop offset="100%" stopColor="#0d9488" />
      </linearGradient>
    </defs>

    {/* Anillo exterior degradado */}
    <circle cx="60" cy="60" r="58" fill="url(#guiaBg)" />
    <circle cx="60" cy="60" r="51" fill="#f8fafc" />

    {/* Núcleo central estilo asistente */}
    <circle cx="60" cy="60" r="36" fill="url(#guiaBg)" />

    {/* Destello / Brújula guía neutra */}
    <path
      d="M60 33 L66 54 L87 60 L66 66 L60 87 L54 66 L33 60 L54 54 Z"
      fill="#ffffff"
    />
    <circle cx="60" cy="60" r="5" fill="#7c3aed" />

    {/* Ondas de audio cuando está hablando */}
    {hablando && (
      <>
        <circle
          cx="60"
          cy="60"
          r="43"
          fill="none"
          stroke="#7c3aed"
          strokeWidth="2.5"
          strokeDasharray="10 8"
          opacity="0.75"
        />
        <circle
          cx="60"
          cy="60"
          r="48"
          fill="none"
          stroke="#0d9488"
          strokeWidth="2"
          opacity="0.5"
        />
      </>
    )}
  </svg>
);

function AvatarGuia({ pasos }) {
  const [pasoActual, setPasoActual] = useState(0);
  const [visible, setVisible] = useState(true);
  const [hablando, setHablando] = useState(false);
  const [silenciado, setSilenciado] = useState(false);
  const [audioBloqueado, setAudioBloqueado] = useState(false);
  const [posicion, setPosicion] = useState({ top: 140, left: 40 });

  const utteranceRef = useRef(null);
  const timerVozRef = useRef(null);

  const detenerVoz = useCallback(() => {
    if (timerVozRef.current) {
      clearTimeout(timerVozRef.current);
      timerVozRef.current = null;
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    utteranceRef.current = null;
    setHablando(false);
  }, []);

  const hablar = useCallback(
    (texto, forzar = false) => {
      if (!("speechSynthesis" in window)) return;
      if (silenciado && !forzar) return;

      detenerVoz();

      timerVozRef.current = setTimeout(() => {
        const ejecutarSpeech = () => {
          const voces = window.speechSynthesis.getVoices();
          const voz =
            voces.find((v) => v.lang === "es-AR") ||
            voces.find((v) => v.lang === "es-419") ||
            voces.find((v) => v.lang === "es-ES") ||
            voces.find((v) => v.lang.toLowerCase().startsWith("es")) ||
            null;

          const utterance = new SpeechSynthesisUtterance(texto);
          utteranceRef.current = utterance;

          if (voz) utterance.voice = voz;
          utterance.lang = voz?.lang || "es-AR";
          utterance.rate = 0.98;
          utterance.pitch = 1;
          utterance.volume = 1;

          let inicioConfirmado = false;

          utterance.onstart = () => {
            inicioConfirmado = true;
            setAudioBloqueado(false);
            setHablando(true);
          };

          utterance.onend = () => {
            setHablando(false);
            utteranceRef.current = null;
          };

          utterance.onerror = (e) => {
            setHablando(false);
            utteranceRef.current = null;
            if (e.error === "not-allowed") {
              setAudioBloqueado(true);
            }
          };

          if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
          }

          window.speechSynthesis.speak(utterance);

          setTimeout(() => {
            if (!inicioConfirmado && !window.speechSynthesis.speaking) {
              setAudioBloqueado(true);
            }
          }, 450);
        };

        if (window.speechSynthesis.getVoices().length === 0) {
          const alCargarVoces = () => {
            window.speechSynthesis.removeEventListener(
              "voiceschanged",
              alCargarVoces
            );
            ejecutarSpeech();
          };
          window.speechSynthesis.addEventListener(
            "voiceschanged",
            alCargarVoces
          );
          setTimeout(ejecutarSpeech, 300);
        } else {
          ejecutarSpeech();
        }
      }, 140);
    },
    [silenciado, detenerVoz]
  );

  useEffect(() => {
    if (!audioBloqueado || !visible || !pasos?.[pasoActual]) return;

    const desbloquearConInteraccion = () => {
      hablar(pasos[pasoActual].mensaje, true);
    };

    window.addEventListener("pointerdown", desbloquearConInteraccion, {
      once: true,
    });
    window.addEventListener("keydown", desbloquearConInteraccion, {
      once: true,
    });

    return () => {
      window.removeEventListener("pointerdown", desbloquearConInteraccion);
      window.removeEventListener("keydown", desbloquearConInteraccion);
    };
  }, [audioBloqueado, visible, pasos, pasoActual, hablar]);

  const calcularPosicion = useCallback((elemento) => {
    const rect = elemento.getBoundingClientRect();
    const anchoTotal = window.innerWidth < 640 ? 290 : 390;
    const altoAprox = 230;

    let nuevaIzquierda;
    if (rect.right + anchoTotal + 24 < window.innerWidth) {
      nuevaIzquierda = rect.right + 20;
    } else if (rect.left - anchoTotal - 24 > 0) {
      nuevaIzquierda = rect.left - anchoTotal - 20;
    } else {
      nuevaIzquierda = Math.max(16, (window.innerWidth - anchoTotal) / 2);
    }

    const nuevaArriba = Math.max(
      95,
      rect.top + window.scrollY + rect.height / 2 - altoAprox / 2
    );

    setPosicion({
      top: nuevaArriba,
      left: nuevaIzquierda,
    });
  }, []);

  useEffect(() => {
    if (!visible || !pasos || !pasos[pasoActual]) return;

    const elemento = document.querySelector(pasos[pasoActual].selector);
    if (!elemento) return;

    elemento.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    calcularPosicion(elemento);
    elemento.classList.add("elemento-destacado");
    hablar(pasos[pasoActual].mensaje);

    const actualizarAlRedimensionar = () => calcularPosicion(elemento);
    window.addEventListener("resize", actualizarAlRedimensionar);

    return () => {
      window.removeEventListener("resize", actualizarAlRedimensionar);
      elemento.classList.remove("elemento-destacado");
      detenerVoz();
    };
  }, [visible, pasoActual, pasos, calcularPosicion, hablar, detenerVoz]);

  const cerrarGuia = () => {
    detenerVoz();
    setVisible(false);
    setPasoActual(0);
  };

  const alternarVoz = () => {
    if (silenciado) {
      setSilenciado(false);
      hablar(pasos[pasoActual].mensaje, true);
    } else {
      setSilenciado(true);
      detenerVoz();
    }
  };

  if (!visible) {
    return (
      <button
        className="avatar-launcher"
        onClick={() => {
          setSilenciado(false);
          setVisible(true);
        }}
        title="Volver a activar la guía"
      >
        <span className="avatar-launcher-svg">
          <AvatarGuiaSVG hablando={false} />
        </span>
        <span className="avatar-launcher-text">Guía interactiva</span>
      </button>
    );
  }

  return (
    <div
      className="avatar-guia"
      style={{
        top: `${posicion.top}px`,
        left: `${posicion.left}px`,
      }}
    >
      <div className="avatar-chat">
        <div className="avatar-chat-top">
          <span className="avatar-step-badge">
            Paso {pasoActual + 1} de {pasos.length}
          </span>

          <div className="avatar-top-actions">
            <button
              type="button"
              className="btn-voz-avatar"
              onClick={alternarVoz}
              title={silenciado ? "Activar voz" : "Silenciar voz"}
              aria-label={silenciado ? "Activar voz" : "Silenciar voz"}
            >
              {silenciado ? "🔇" : "🔊"}
            </button>

            <button
              type="button"
              className="cerrar-avatar"
              onClick={cerrarGuia}
              aria-label="Cerrar guía"
            >
              ✕
            </button>
          </div>
        </div>

        <h3>{pasos[pasoActual].titulo}</h3>
        <p>{pasos[pasoActual].mensaje}</p>

        {audioBloqueado && !silenciado && (
          <button
            type="button"
            className="btn-activar-audio"
            onClick={() => hablar(pasos[pasoActual].mensaje, true)}
          >
            🔊 Tocar para escuchar la guía
          </button>
        )}

        <div className="avatar-botones">
          <button
            type="button"
            className="btn-guia-sec"
            disabled={pasoActual === 0}
            onClick={() => setPasoActual(pasoActual - 1)}
          >
            ←
          </button>

          {pasoActual < pasos.length - 1 ? (
            <button
              type="button"
              className="btn-guia-prim"
              onClick={() => setPasoActual(pasoActual + 1)}
            >
              Siguiente →
            </button>
          ) : (
            <button
              type="button"
              className="btn-guia-prim"
              onClick={cerrarGuia}
            >
              Finalizar ✓
            </button>
          )}
        </div>
      </div>

      <button
        type="button"
        className={`avatar-personaje ${hablando ? "esta-hablando" : ""}`}
        onClick={() => hablar(pasos[pasoActual].mensaje, true)}
        title="Repetir explicación"
      >
        <AvatarGuiaSVG hablando={hablando} />
      </button>
    </div>
  );
}

export default AvatarGuia;