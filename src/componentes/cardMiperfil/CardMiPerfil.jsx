import fotodiana from "../../assets/diana.jpg";
import "../cardMiperfil/CardMiPerfil.css";
function CardMiPerfil() {
    return (
        <>
  <div className="perfil-wrapper">
        <div className="perfil-card">
          <div className="perfil-header">
            <img
              src={fotodiana}
              alt="perfil"
              className="perfil-foto"
            />
            <div>
              <h2 className="perfil-nombre">Diana Ciganda</h2>
              <h2 id="sobreMi"className="descripcion">Sobre mi:</h2>
              <p className="descripcion">Soy terapeuta holistica desde el año 2019 y me gusta enseñar</p>
            </div>
          </div>

          <div className="perfil-cursos">
            <h3>Cursos que dicta:</h3>
            <div className="cursos-grid">
              <span className="curso-chip">Péndulo hebreo nivel 1</span>
              <span className="curso-chip">Péndulo hebreo diagnóstico avanzado</span>
              <span className="curso-chip">Sanación energética con ángeles</span>
              <span className="curso-chip">Música terapéutica</span>
            </div>
          </div>

          <button className="editar-btn">✏️ Editar cursos</button>
        </div>
      </div>
        </>
    )
}
export default CardMiPerfil