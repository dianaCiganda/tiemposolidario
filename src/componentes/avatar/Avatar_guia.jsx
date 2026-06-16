import React, { useEffect, useState } from "react";
import "../avatar/Avatar.css";

function AvatarGuia({ pasos }) {
  const [pasoActual, setPasoActual] = useState(0);

  const [posicion, setPosicion] = useState({
    top: 100,
    left: 100,
  });

  const [visible, setVisible] = useState(true);

  const hablar = (texto) => {
    speechSynthesis.cancel();

    const utterance =
      new SpeechSynthesisUtterance(texto);

    const reproducir = () => {
      const voces =
        speechSynthesis.getVoices();

      console.log(
        "Voces disponibles:",
        voces
      );

      // Buscar voz argentina
      let voz =
        voces.find(
          (v) => v.lang === "es-AR"
        ) ||

        // Buscar cualquier voz en español
        voces.find((v) =>
          v.lang.startsWith("es")
        ) ||

        null;

      if (voz) {
        utterance.voice = voz;

        console.log(
          "Usando voz:",
          voz.name,
          voz.lang
        );
      }

      utterance.lang = "es-AR";

      utterance.rate = 0.95;

      utterance.pitch = 1;

      utterance.volume = 1;

      speechSynthesis.speak(
        utterance
      );
    };

    // Algunas veces las voces todavía no cargaron
    if (
      speechSynthesis.getVoices()
        .length === 0
    ) {
      speechSynthesis.onvoiceschanged =
        reproducir;
    } else {
      reproducir();
    }
  };

  useEffect(() => {
    if (!pasos[pasoActual]) return;

    const elemento =
      document.querySelector(
        pasos[pasoActual].selector
      );

    if (!elemento) return;

    elemento.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    const rect =
      elemento.getBoundingClientRect();

    const anchoChat = 280;
    const anchoAvatar = 80;

    let nuevaIzquierda;

    if (
      rect.right +
        anchoChat +
        50 <
      window.innerWidth
    ) {
      nuevaIzquierda =
        rect.right + 20;
    } else {
      nuevaIzquierda =
        rect.left -
        anchoChat -
        anchoAvatar -
        20;
    }

    setPosicion({
      top:
        rect.top +
        window.scrollY +
        rect.height / 2 -
        50,

      left: Math.max(
        20,
        nuevaIzquierda
      ),
    });

    elemento.classList.add(
      "elemento-destacado"
    );

    hablar(
      pasos[pasoActual].mensaje
    );

    return () => {
      elemento.classList.remove(
        "elemento-destacado"
      );

      speechSynthesis.cancel();
    };
  }, [pasoActual, pasos]);

  if (!visible) return null;

  return (
    <div
      className="avatar-guia"
      style={{
        top: posicion.top,
        left: posicion.left,
      }}
    >
      <div className="avatar-chat">
        <button
          className="cerrar-avatar"
          onClick={() => {
            speechSynthesis.cancel();

            setVisible(false);
          }}
        >
          ✕
        </button>

        <h3>
          {pasos[pasoActual].titulo}
        </h3>

        <p>
          {pasos[pasoActual].mensaje}
        </p>

        <div className="avatar-botones">
          <button
            disabled={
              pasoActual === 0
            }
            onClick={() =>
              setPasoActual(
                pasoActual - 1
              )
            }
          >
            ←
          </button>

          {pasoActual <
          pasos.length - 1 ? (
            <button
              onClick={() =>
                setPasoActual(
                  pasoActual + 1
                )
              }
            >
              →
            </button>
          ) : (
            <button
              onClick={() => {
                speechSynthesis.cancel();

                setVisible(false);
              }}
            >
              ✓
            </button>
          )}
        </div>
      </div>

      <div className="avatar-personaje">
        👩‍🏫
      </div>
    </div>
  );
}

export default AvatarGuia;
