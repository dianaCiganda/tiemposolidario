import "../stiles/Notificaciones.css";
import Footer from "../componentes/footer/Footer";
import Navbar from "../componentes/navbar/Navbar";

const Notificaciones = () => {
  return (
    <>
    <Navbar/>
      <div className="notificaciones-container">
        <div className="notificaciones-card">
          <div className="notificaciones-header">
            <span className="notificaciones-icon">🔔</span>
            <h2>Notificaciones</h2>
          </div>
          <p>
            Aquí podrás ver todos los avisos importantes relacionados con tu
            cuenta: cambios, mensajes nuevos y recordatorios de actividades.
          </p>
          <p className="notificaciones-final">
            Mantenete atent@ para no perderte nada.
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Notificaciones;
