import { Routes, Route } from "react-router-dom";
import Inicio from "./pages/Inicio";
import Registro from "./pages/Registro";
import Billeta from "./pages/Billetera";
import Matcheo from "./pages/Matcheo";
import Mensaje from "./pages/Mensaje";
import MiPerfil from "./pages/MiPerfil";
import Notificaciones from "./pages/Notificaciones";
import PanelHoras from "./pages/PanelHoras";
import SobreNosotros from "./pages/SobreNosotros";
import Contacto from "./pages/Contacto";
import Preguntas from "./pages/PreguntasFrecuentes";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/billetera" element={<Billeta />} />
        <Route path="/matcheo" element={<Matcheo />} />
        <Route path="/mensaje" element={<Mensaje />} />
        <Route path="/miperfil" element={<MiPerfil />} />
        <Route path="/notificaciones" element={<Notificaciones />} />
        <Route path="/panelhoras" element={<PanelHoras />} />
         <Route path="/sobre-nosotros" element={<SobreNosotros />} />
           <Route path="/contacto" element={<Contacto />} />
              <Route path="/preguntas-frecuentes" element={<Preguntas />} />
      </Routes>
    </>
  );
}

export default App;
