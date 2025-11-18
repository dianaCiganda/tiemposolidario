import { Routes, Route, BrowserRouter, useLocation } from "react-router-dom";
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
import NavbarInicio from "./componentes/navbar-inicio/Navbar-inicio";
import InicioSesion from "./pages/IniciarSesion";
import NavbarSoloInicio from "./componentes/Navbar-solo-inicio/Navbar-solo-inicio";


function AppContent({ isLoggedIn, setIsLoggedIn }) {
  const location = useLocation();

  // Páginas sin navbar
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
      {!hideNavbar && isLoggedIn && <Navbar />}
      {location.pathname === "/" && <NavbarInicio />}
        {location.pathname === "/iniciarSesion" && <NavbarSoloInicio />}
         {location.pathname === "/registro" && <NavbarSoloInicio />}
           {location.pathname === "/sobre-nosotros" && <NavbarSoloInicio />}
             {location.pathname === "/contacto" && <NavbarSoloInicio />}
               {location.pathname === "/preguntas-frecuentes" && <NavbarSoloInicio />}


      <Routes>
        <Route path="/" element={<Inicio setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/registro" element={<Registro setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/iniciarSesion" element={<InicioSesion setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/billetera" element={isLoggedIn ? <Billeta /> : <Inicio setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/matcheo" element={isLoggedIn ? <Matcheo /> : <Inicio setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/mensaje" element={isLoggedIn ? <Mensaje /> : <Inicio setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/miperfil" element={isLoggedIn ? <MiPerfil /> : <Inicio setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/notificaciones" element={isLoggedIn ? <Notificaciones /> : <Inicio setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/panelhoras" element={isLoggedIn ? <PanelHoras /> : <Inicio setIsLoggedIn={setIsLoggedIn} />} />

        <Route path="/sobre-nosotros" element={<SobreNosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/preguntas-frecuentes" element={<Preguntas />} />
      </Routes>

      <Footer />
    </>
  );
}


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Cargar login
  useEffect(() => {
    const storedLogin = localStorage.getItem("isLoggedIn");
    if (storedLogin === "true") setIsLoggedIn(true);
  }, []);

  // Guardar login
  useEffect(() => {
    localStorage.setItem("isLoggedIn", isLoggedIn);
  }, [isLoggedIn]);

  return (
    <BrowserRouter>
      <AppContent isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
    </BrowserRouter>
  );
}

export default App;
