import React, { useEffect, useState, useCallback, useRef } from "react";
import "../avatar/Avatar.css";

const AvatarSofiaSVG = ({ hablando }) => (
  <svg
    viewBox="0 0 120 120"
    className={`sofia-svg ${hablando ? "hablando" : ""}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="sofiaBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#97368c" />
        <stop offset="55%" stopColor="#7c3aed" />
        <stop offset="100%" stopColor="#0d9488" />
      </linearGradient>
      <linearGradient id="sofiaHair" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1e1b4b" />
        <stop offset="100%" stopColor="#0f172a" />
      </linearGradient>
    </defs>

    {/* Fondo circular */}
    <circle cx="60" cy="60" r="58" fill="url(#sofiaBg)" />
    <circle cx="60" cy="60" r="52" fill="#f8fafc" />

    {/* Cabello atrás */}
    <path
      d="M30 56 C28 28, 92 28, 90 56 C92 78, 86 92, 78 96 L42 96 C34 92, 28 78, 30 56 Z"
      fill="url(#sofiaHair)"
    />

    {/* Blusa / Hombros */}
    <path
      d="M26 108 C30 88, 90 88, 94 108 Z"
      fill="url(#sofiaBg)"
    />

    {/* Cuello */}
    <rect x="52" y="72" width="16" height="18" rx="7" fill="#fbd3b6" />

    {/* Rostro */}
    <path
      d="M41 52 C41 37, 79 37, 79 52 C79 68, 70 78, 60 78 C50 78, 41 68, 41 52 Z"
      fill="#fde2ce"
    />

    {/* Flequillo */}
    <path
      d="M40 50 C42 33, 78 33, 80 50 C73 41, 63 40, 56 45 C49 40, 44 43, 40 50 Z"
      fill="url(#sofiaHair)"
    />

    {/* Lentes modernos */}
    <rect
      x="44"
      y="50"
      width="13"
      height="9"
      rx="4"
      fill="rgba(255,255,255,0.4)"
      stroke="#7c3aed"
      strokeWidth="2"
    />
    <rect
      x="63"
      y="50"
      width="13"
      height="9"
      rx="4"
      fill="rgba(255,255,255,0.4)"
      stroke="#7c3aed"
      strokeWidth="2"
    />
    <line x1="57" y1="54" x2="63" y2="54" stroke="#7c3aed" strokeWidth="2" />

    {/* Ojos */}
    <circle cx="50.5" cy="54.5" r="2" fill="#0f172a" />
    <circle cx="69.5" cy="54.5" r="2" fill="#0f172a" />

    {/* Mejillas */}
    <ellipse cx="46" cy="62" rx="3.5" ry="2" fill="#f472b6" opacity="0.45" />
    <ellipse cx="74" cy="62" rx="3.5" ry="2" fill="#f472b6" opacity="0.45" />

    {/* Sonrisa / Boca animada */}
    {hablando ? (
      <ellipse cx="60" cy="67" rx="4.5" ry="3.2" fill="#be185d" />
    ) : (
      <path
        d="M54 66 Q60 71 66 66"
        fill="none"
        stroke="#be185d"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
    )}
  </svg>
);

const seleccionarVozFemenina = () => {
  const voces = window.speechSynthesis.getVoices();
  const vocesEs = voces.filter((v) =>
    v.lang.toLowerCase().startsWith("es")
  );

  if (vocesEs.length === 0) return null;

  const nombresMasculinos = [
    "tomas",
    "tomás",
    "pablo",
    "jorge",
    "raul",
    "raúl",
    "carlos",
    "diego",
    "alonso",
    "andres",
    "andrés",
    "alvaro",
    "álvaro",
    "enrique",
    "manuel",
    "juan",
    "male",
    "hombre"
  ];

  const nombresFemeninos = [
    "elena",
    "sabina",
    "paulina",
    "helena",
    "laura",
    "monica",
    "mónica",
    "sofia",
    "sofía",
    "lucia",
    "lucía",
    "camila",
    "valentina",
    "salome",
    "salomé",
    "dalia",
    "paloma",
    "elvira",
    "carmen",
    "isabel",
    "female",
    "mujer",
    "google español"
  ];

  const esMasculina = (voz) =>
    nombresMasculinos.some((m) => voz.name.toLowerCase().includes(m));

  const esFemenina = (voz) =>
    nombresFemeninos.some((f) => voz.name.toLowerCase().includes(f));

  // 1. Voz femenina en español de Argentina o Latinoamérica
  const femLatam = vocesEs.find(
    (v) =>
      (v.lang.toLowerCase() === "es-ar" ||
        v.lang.toLowerCase() === "es-419" ||
        v.lang.toLowerCase() === "es-mx") &&
      esFemenina(v)
  );
  if (femLatam) return femLatam;

  // 2. Cualquier voz femenina en español
  const femCualquiera = vocesEs.find((v) => esFemenina(v));
  if (femCualquiera) return femCualquiera;

  // 3. Cualquier voz en español que NO sea masculina conocida
  const noMasculina = vocesEs.find((v) => !esMasculina(v));
  if (noMasculina) return noMasculina;

  // 4. Fallback si el dispositivo solo tiene una voz en español instalada
  return vocesEs[0];
};

function AvatarGuia({ pasos }) {
  const [pasoActual, setPasoActual] = useState(0);
  const [visible, setVisible] = useState(true);
  const [hablando, setHablando] = useState(false);
  const [silenciado, setSilenciado] = useState(false);
  const [audioBloqueado, setAudioBloqueado] = useState(false);
  const [posicion, setPosicion] = useState({ top: 140, left: 40 });

  // Referencias para evitar que el garbage collector corte la voz o se pisen timers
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

      // Pausa breve de 140ms para evitar que cancel() trabe el siguiente speak()
      timerVozRef.current = setTimeout(() => {
        const ejecutarSpeech = () => {
          const voz = seleccionarVozFemenina();

          const utterance = new SpeechSynthesisUtterance(texto);
          utteranceRef.current = utterance;

          if (voz) utterance.voice = voz;
          utterance.lang = voz?.lang || "es-AR";
          utterance.rate = 0.98;
          utterance.pitch = 1.06;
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

          // Si el navegador bloqueó el autoplay silenciosamente, mostramos aviso para activar con 1 clic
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
          // Fallback por si voiceschanged nunca dispara en algún navegador
          setTimeout(ejecutarSpeech, 300);
        } else {
          ejecutarSpeech();
        }
      }, 140);
    },
    [silenciado, detenerVoz]
  );

  // Desbloquea la voz en la primera interacción del usuario si el navegador bloqueó el autoplay inicial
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
        title="Volver a activar la guía de Sofía"
      >
        <span className="avatar-launcher-svg">
          <AvatarSofiaSVG hablando={false} />
        </span>
        <span className="avatar-launcher-text">Guía con Sofía</span>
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
            🔊 Tocar para escuchar a Sofía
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
        title="Repetir explicación de Sofía"
      >
        <AvatarSofiaSVG hablando={hablando} />
      </button>
    </div>
  );
}

export default AvatarGuia;