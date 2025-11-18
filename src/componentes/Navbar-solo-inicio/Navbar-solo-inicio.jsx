import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar-solo-inicio.css";
import logo from "../../assets/logo.png";

const NavbarSoloInicio = () => {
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
                    <Link to="/" className="navbar-link" onClick={cerrarMenu}>
                        Inicio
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

export default NavbarSoloInicio;
