import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../navbar/Navbar.css"; 
import logo from "../../assets/logo.png";

const NavbarInicio = () => {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const toggleMenu = () => setMenuAbierto(!menuAbierto);
  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <nav className={`navbar ${menuAbierto ? "active" : ""}`}>
      <div className="navbar-logo">
        <Link to="/" className="navbar-link" onClick={cerrarMenu}>
          <img src={logo} alt="Logo" className="logo" />
        </Link>
      </div>

      <ul className={`navbar-links ${menuAbierto ? "show" : ""}`}>
        <li>
          <Link to="iniciarSesion" className="navbar-link" onClick={cerrarMenu}>
            Iniciar Sesión
          </Link>
        </li>

        <li>
          <Link to="/registro" className="navbar-link" onClick={cerrarMenu}>
            Registrarse
          </Link>
        </li>
      </ul>

      <div className="menu-toggle" onClick={toggleMenu}>
        <div className={`bar ${menuAbierto ? "open" : ""}`}></div>
        <div className={`bar ${menuAbierto ? "open" : ""}`}></div>
        <div className={`bar ${menuAbierto ? "open" : ""}`}></div>
      </div>
    </nav>
  );
};

export default NavbarInicio;
