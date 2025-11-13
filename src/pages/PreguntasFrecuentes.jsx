import "../stiles/PreguntasFrecuentes.css";
import Footer from "../componentes/footer/Footer";
function Preguntas() {
    return(
    <>
    <section className="faq-section">
      <h2>Preguntas Frecuentes</h2>

      <details>
        <summary>¿Qué es un trueque de trabajo?</summary>
        <p>
          Es un intercambio de servicios entre personas sin usar dinero. Por
          ejemplo, un diseñador puede ofrecer un logo a cambio de clases de
          inglés.
        </p>
      </details>

      <details>
        <summary>¿Cómo funciona la plataforma?</summary>
        <p>
          Creás tu perfil, publicás qué servicios ofrecés y qué necesitás, y
          podés contactar a otros usuarios para coordinar un intercambio justo.
        </p>
      </details>

      <details>
        <summary>¿Tiene costo?</summary>
        <p>No, el uso de la plataforma es totalmente gratuito.</p>
      </details>

      <details>
        <summary>¿Qué tipo de servicios se pueden intercambiar?</summary>
        <p>
          Cualquier servicio: clases, diseño, marketing, reparación,
          asesoramiento, fotografía, entre otros.
        </p>
      </details>
    </section>
    <Footer/>
      </>
    )
    
}
export default Preguntas