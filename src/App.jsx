import { Routes, Route, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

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
import Navbar from "./componentes/navbar/Navbar";
import Footer from "./componentes/footer/Footer";
import NavbarInicio from "./componentes/navbar-inicio-registrarse/Navbar-inicio-registrarse";
import NavbarSoloInicio from "./componentes/navbar-solo-inicio/Navbar-solo-inicio";
import InicioSesion from "./pages/IniciarSesion";
import Mensajes from "./pages/Mensaje";

function App() {

  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Cargar login desde localStorage
  useEffect(() => {
    const storedLogin = localStorage.getItem("isLoggedIn");
    if (storedLogin === "true") setIsLoggedIn(true);
  }, []);

  // Guardar login en localStorage
  useEffect(() => {
    localStorage.setItem("isLoggedIn", isLoggedIn);
  }, [isLoggedIn]);

  // Páginas sin navbar de usuario
  const noNavbarPages = [
    "/",
    "/registro",
    "/sobre-nosotros",
    "/preguntas-frecuentes",
    "/contacto",
    "/iniciarSesion"
  ];

  const hideNavbar = noNavbarPages.includes(location.pathname);

  return (
    <>
      {/* NAVBARS */}
      {!hideNavbar && isLoggedIn && <Navbar />}
      {location.pathname === "/" && <NavbarInicio />}
      {[
        "/iniciarSesion",
        "/registro",
        "/sobre-nosotros",
        "/contacto",
        "/preguntas-frecuentes",
      ].includes(location.pathname) && <NavbarSoloInicio />}

      {/* RUTAS */}
      <Routes>
        <Route path="/" element={<Inicio setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/registro" element={<Registro setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/iniciarSesion" element={<InicioSesion setIsLoggedIn={setIsLoggedIn} />} />

        {/* RUTAS PROTEGIDAS */}
        <Route path="/billetera" element={isLoggedIn ? <Billeta /> : <Inicio setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/matcheo" element={isLoggedIn ? <Matcheo /> : <Inicio setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/mensaje" element={isLoggedIn ? <Mensaje /> : <Inicio setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/miperfil" element={isLoggedIn ? <MiPerfil /> : <Inicio setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/notificaciones" element={isLoggedIn ? <Notificaciones /> : <Inicio setIsLoggedIn={setIsLoggedIn} />} />
        <Route
          path="/panelhoras"
          element={
            isLoggedIn
              ? (
                <PanelHoras
                  dniActual={
                    JSON.parse(localStorage.getItem("usuarioLogueado"))?.dni
                  }
                />
              )
              : <Inicio setIsLoggedIn={setIsLoggedIn} />
          }
        />

        <Route
          path="/mensaje/:email"
          element={isLoggedIn ? <Mensajes /> : <Inicio setIsLoggedIn={setIsLoggedIn} />}
        />

        {/* RUTAS PÚBLICAS */}
        <Route path="/sobre-nosotros" element={<SobreNosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/preguntas-frecuentes" element={<Preguntas />} />

      </Routes>

      <Footer />
    </>
  );
}

export default App;
