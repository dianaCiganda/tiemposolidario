import "../stiles/MiPerfil.css";
import CardMiPerfil from "../componentes/cardMiperfil/CardMiPerfil.jsx";
import Footer from "../componentes/footer/Footer";
import Navbar from "../componentes/navbar/Navbar";


const MiPerfil = () => {
  return (
    <>
      <Navbar />
      <h2 className="bienvenida">
  ¡Bienvenida,Diana! 🌸  
</h2>
<p className="bienvenida-texto">
  Nos alegra verte nuevamente. Aquí puedes revisar tus cursos y actualizarlos.
</p>
    <CardMiPerfil/>
      <Footer/>
    </>
  );
};

export default MiPerfil;
