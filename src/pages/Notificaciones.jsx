import "../stiles/Notificaciones.css";

const Notificaciones = () => {
  return (
    <>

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
    </>
  );
};

export default Notificaciones;
