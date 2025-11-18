import "../stiles/Billetera.css";


const Billetera = () => {
  return (
    <>
      <div className="billetera-container">
        <div className="billetera-card">
          <div className="billetera-header">
            <span className="billetera-icon">⏰</span>
            <h2>Billetera de Horas</h2>
          </div>
          <div className="billetera-body">
            <p>Saldo disponible</p>
            <div className="billetera-saldo">
              <strong>12 h</strong>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Billetera;
