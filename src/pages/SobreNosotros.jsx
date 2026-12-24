import "../stiles/SobreNosotros.css";

function SobreNosotros() {
  return (
    <section className="about-us">
      <div className="about-container">
        <span className="about-badge">Nuestra misión</span>
        <h2>Sobre Nosotros</h2>

        <p className="about-lead">
          En <strong>Tiempo Solidario</strong> creemos que cada minuto cuenta.
          Somos una plataforma que conecta personas dispuestas a compartir su
          tiempo y saberes con quienes los necesitan.
        </p>

        <p>
          Nuestro objetivo es fomentar la solidaridad, la empatía y el compromiso
          social, haciendo que ayudar y aprender sea tan sencillo como
          intercambiar unas horas. Juntos construimos una comunidad donde todos
          aportan lo más valioso que tienen: su tiempo, su conocimiento y su
          voluntad de transformar su entorno.
        </p>

        <div className="about-pillars">
          <div className="about-pillar">
            <span className="pillar-icon">🤝</span>
            <h3>Reciprocidad</h3>
            <p>Todas las habilidades tienen el mismo valor: una hora vale una hora.</p>
          </div>

          <div className="about-pillar">
            <span className="pillar-icon">🌱</span>
            <h3>Comunidad activa</h3>
            <p>Aprendé algo nuevo mientras compartís lo que sabés hacer.</p>
          </div>

          <div className="about-pillar">
            <span className="pillar-icon">⏳</span>
            <h3>Sin barreras</h3>
            <p>Un banco de tiempo accesible y transparente para todos.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SobreNosotros;