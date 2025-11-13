import "../stiles/Billetera.css";
import Footer from "../componentes/footer/Footer";
import Navbar from "../componentes/navbar/Navbar";


const Billetera = () => {
  return (
    <>
    <Navbar/>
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
      <Footer />
    </>
  );
};

export default Billetera;
